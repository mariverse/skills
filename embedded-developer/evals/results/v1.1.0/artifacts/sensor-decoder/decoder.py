"""Decode complete six-byte temperature sensor UART frames without I/O."""

__all__ = ["decode_frame"]


def decode_frame(frame: bytes) -> dict:
    """Return sequence, temperature_c and raw, or raise ValueError.

    The CRC is MSB-first CRC-8 with polynomial 0x07, initial value 0,
    no reflection and no final XOR, over the first five wire bytes.
    """
    if len(frame) != 6:
        raise ValueError("A frame must contain exactly six bytes")
    if frame[0] != 0xA5:
        raise ValueError("Invalid magic byte")
    if frame[4] != 0x01:
        raise ValueError("Status must be ready with no fault or reserved bits")

    crc = 0
    for byte in frame[:5]:
        crc ^= byte
        for _ in range(8):
            if crc & 0x80:
                crc = ((crc << 1) ^ 0x07) & 0xFF
            else:
                crc = (crc << 1) & 0xFF
    if crc != frame[5]:
        raise ValueError("Checksum mismatch")

    raw = int.from_bytes(frame[2:4], byteorder="little", signed=True)
    return {"sequence": frame[1], "temperature_c": raw / 100.0, "raw": raw}
