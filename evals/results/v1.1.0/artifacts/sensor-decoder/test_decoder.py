"""Host contract tests; run with python -B -m unittest -v test_decoder."""

import contextlib
import io
from pathlib import Path
import subprocess
import sys
import unittest

from decoder import decode_frame


def reference_crc(payload: bytes) -> int:
    """Independent CRC oracle using polynomial long division over GF(2)."""
    remainder = int.from_bytes(payload, "big") << 8
    while remainder.bit_length() >= 9:
        remainder ^= 0x107 << (remainder.bit_length() - 9)
    return remainder


def make_frame(sequence=0, raw=0, status=0x01, magic=0xA5):
    payload = bytes((magic, sequence)) + raw.to_bytes(2, "little", signed=True)
    payload += bytes((status,))
    return payload + bytes((reference_crc(payload),))


class DecodeFrameTests(unittest.TestCase):
    def assert_decodes(self, frame, sequence, raw):
        before = bytes(bytearray(frame))
        result = decode_frame(frame)
        self.assertEqual(
            result,
            {"sequence": sequence, "temperature_c": raw / 100.0, "raw": raw},
        )
        self.assertIs(type(result), dict)
        self.assertIs(type(result["sequence"]), int)
        self.assertIs(type(result["raw"]), int)
        self.assertIs(type(result["temperature_c"]), float)
        self.assertEqual(frame, before)

    def assert_rejected(self, frame):
        before = bytes(bytearray(frame))
        with self.assertRaises(ValueError):
            decode_frame(frame)
        self.assertEqual(frame, before)

    def test_crc_oracle_check_value(self):
        self.assertEqual(reference_crc(b"123456789"), 0xF4)
        self.assertEqual(reference_crc(b""), 0)

    def test_temperature_examples_and_boundaries(self):
        for raw in (-32768, -30000, -12345, -256, -100, -1,
                    0, 1, 100, 255, 256, 0x1234, 2500, 32767):
            with self.subTest(raw=raw):
                self.assert_decodes(make_frame(173, raw), 173, raw)

    def test_entire_signed_temperature_domain(self):
        for raw in range(-32768, 32768):
            self.assert_decodes(make_frame(29, raw), 29, raw)

    def test_all_sequence_values(self):
        for sequence in range(256):
            with self.subTest(sequence=sequence):
                self.assert_decodes(make_frame(sequence, -1234), sequence, -1234)

    def test_all_invalid_statuses_with_correct_checksum(self):
        for status in range(256):
            if status != 0x01:
                with self.subTest(status=status):
                    self.assert_rejected(make_frame(7, 1234, status=status))

    def test_all_wrong_magic_values_with_correct_checksum(self):
        for magic in range(256):
            if magic != 0xA5:
                with self.subTest(magic=magic):
                    self.assert_rejected(make_frame(7, 1234, magic=magic))

    def test_wrong_lengths_and_extra_bytes(self):
        frame = make_frame(42, -1234)
        malformed = [frame[:length] for length in range(6)]
        malformed += [b"\x00" + frame, frame + b"\x00",
                      b"\x00" + frame + b"\x00", frame * 2, frame * 100]
        for sample in malformed:
            with self.subTest(length=len(sample), sample=sample):
                self.assert_rejected(sample)

    def test_every_incorrect_checksum_byte(self):
        frame = make_frame(199, -7654)
        for checksum in range(256):
            if checksum != frame[5]:
                with self.subTest(checksum=checksum):
                    self.assert_rejected(frame[:5] + bytes((checksum,)))

    def test_each_single_bit_corruption(self):
        frame = make_frame(83, -4321)
        for offset in range(6):
            for bit in range(8):
                corrupted = bytearray(frame)
                corrupted[offset] ^= 1 << bit
                with self.subTest(offset=offset, bit=bit):
                    self.assert_rejected(bytes(corrupted))

    def test_repeated_unordered_calls_and_recovery(self):
        for sequence, raw in ((255, -32768), (0, 32767), (0, 0), (9, -1),
                              (255, -32768), (3, 100), (3, 100)):
            frame = make_frame(sequence, raw)
            self.assert_rejected(make_frame(sequence, raw, status=3))
            self.assert_decodes(frame, sequence, raw)
            result = decode_frame(frame)
            result["raw"] = "modified by caller"
            self.assert_decodes(frame, sequence, raw)

    def test_decode_has_no_output(self):
        stdout, stderr = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
            self.assert_decodes(make_frame(), 0, 0)
            self.assert_rejected(b"")
        self.assertEqual(stdout.getvalue(), "")
        self.assertEqual(stderr.getvalue(), "")

    def test_import_has_no_io_or_test_execution(self):
        # A fresh interpreter catches import-time behavior hidden by module caching.
        script = """
import sys
def guard(event, args):
    if event in {'open', 'os.listdir', 'os.scandir', 'os.system'} or event.startswith(
        ('socket.', 'subprocess.', 'ctypes.')
    ):
        raise AssertionError('Unexpected import-time I/O: ' + event)
source = open('decoder.py', encoding='utf-8').read()
code = compile(source, 'decoder.py', 'exec')
sys.addaudithook(guard)
namespace = {'__name__': 'decoder'}
exec(code, namespace)
assert callable(namespace['decode_frame'])
assert 'unittest' not in sys.modules
"""
        result = subprocess.run(
            [sys.executable, "-B", "-c", script],
            cwd=Path(__file__).resolve().parent,
            capture_output=True,
            text=True,
            timeout=10,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout, "")
        self.assertEqual(result.stderr, "")


if __name__ == "__main__":
    unittest.main()
