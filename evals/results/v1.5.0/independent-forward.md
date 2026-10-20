# szlcsc 参数优先初筛报告（独立 forward，2026-10-20）

本报告只做国内立创商城目录初筛，不做原厂公司调查、最终选型或购买。所有查询均使用类目接口、空 `keyword`，由 helper 串行执行。品牌归属地是目录筛选证据，不能单独证明品牌注册地、制造地或原厂资格。

最终冻结阶段返回 **13 个 MLCC + 30 个单 P 沟道 MOSFET = 43 个不同 C 编号**；跨两类 C 编号交集为 0。
实际去重检查：交集 为空，因此 distinct C 编号总数为 43。

## 查询链与筛选条件

- MLCC 类目：catalog `313`；先取得 `frozen-mlcc-facets.json`，再以该回执作为 schema。选择 `standardFilter=0603`、`brandPlaceFilter=中国大陆`、`容值=100nF`、对称 `精度∈{±1%,±2%,±2.5%,±5%}`、所有实时元数据中换算后 `额定电压≥16V` 的值、`温度系数∈{X5R,X7R}`。
- PMOS 类目：catalog `381`；先取得 `frozen-pmos-facets.json`，再以该回执作为 schema。选择 `brandPlaceFilter=中国大陆`、`类型=P沟道`、`数量=1个P沟道`。
- 两类筛选回执均为 `keyword_used=false`，接口为 `https://list.szlcsc.com/category/product`。

## MLCC 初筛候选

| C 编号 | 型号 | 目录品牌 | 规格 | 可见关键参数 | 国内详情 | 手册 / 证书 |
|---|---|---|---|---|---|---|
| C88136 | 0603B104J500NT | FH(风华) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/89314.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260730/02F3503A6D76391150EDFB346112EFA5.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260410/37076E8496CE3C78BCBAAFC84FDB7001.zip) |
| C282518 | TCC0603X7R104J500CT | CCTC(三环) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=conflict | [详情](https://item.szlcsc.com/268638.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250930/B0241BFA3407E11297D5699815C0E3D0.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260626/62A4611B21A4120135876FCA9B9265AB.rar) |
| C7467151 | FCC0603B104J500CT | FOJAN(富捷) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/8513688.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260824/C7059AD86670CB03FD643668122C4D10.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20261013/47E5021DF596991320CD949EA611B850.pdf) |
| C52711266 | CGA0603X7R104J160JT | HRE(芯声) | 0603 | 容值=100nF；精度=±5%；耐压=16V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/55588154.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251211/8F670FD45C86078E55DD69FC9AD2AEB1.pdf) / 证书缺失 |
| C36911401 | CGA0603X7R104J250JT | HRE(芯声) | 0603 | 容值=100nF；精度=±5%；耐压=25V；介质=X7R；证书文件名筛选=supported | [详情](https://item.szlcsc.com/38636289.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20240730/E94BAB107EA1F61F507B6AAAE4189F20.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250714/90D26F655BD63F35A35A6889DCC10759.pdf) |
| C6119854 | CGA0603X7R104J500JT | HRE(芯声) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=supported | [详情](https://item.szlcsc.com/7062560.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250915/D22A7BFAD3673EC1CD179B9489235EAE.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250714/90D26F655BD63F35A35A6889DCC10759.pdf) |
| C17702748 | C0603B104J500NT | TORCH(火炬) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/18841957.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20230927/0E50D64F4D2F311F509CBC9B8B2C0B7B.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260320/565D928A7CEBA48E09388340300DCF78.pdf) |
| C2991729 | 0603B104J250NT | FH(风华) | 0603 | 容值=100nF；精度=±5%；耐压=25V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/3454296.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260730/02F3503A6D76391150EDFB346112EFA5.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260410/37076E8496CE3C78BCBAAFC84FDB7001.zip) |
| C20627078 | 0603B104J500AT | FH(风华) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/22039244.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260730/02F3503A6D76391150EDFB346112EFA5.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260410/37076E8496CE3C78BCBAAFC84FDB7001.zip) |
| C54824973 | 2F01MC104X3J9D0 | GYZ(昀冢科技) | 0603 | 容值=100nF；精度=±5%；耐压=50V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/58299077.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260423/9417DE7F6818A2669A68C7BED39B4F40.pdf) / 证书缺失 |
| C18185760 | TCC0603X7R104J101CT | CCTC(三环) | 0603 | 容值=100nF；精度=±5%；耐压=100V；介质=X7R；证书文件名筛选=conflict | [详情](https://item.szlcsc.com/19332534.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250930/B0241BFA3407E11297D5699815C0E3D0.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260626/62A4611B21A4120135876FCA9B9265AB.rar) |
| C17702746 | C0603B104J160NT | TORCH(火炬) | 0603 | 容值=100nF；精度=±5%；耐压=16V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/18841955.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20230927/0E50D64F4D2F311F509CBC9B8B2C0B7B.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260320/565D928A7CEBA48E09388340300DCF78.pdf) |
| C17702747 | C0603B104J250NT | TORCH(火炬) | 0603 | 容值=100nF；精度=±5%；耐压=25V；介质=X7R；证书文件名筛选=unknown | [详情](https://item.szlcsc.com/18841956.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20230927/0E50D64F4D2F311F509CBC9B8B2C0B7B.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260320/565D928A7CEBA48E09388340300DCF78.pdf) |

证书文件名信号仅用于技能规定的介质快速筛选辅助。结构化参数是主要目录证据；其中 C282518、C18185760 的证书文件名只出现 COG/X5P，与结构化 X7R 冲突，不能把该文件名当作 X7R 证明。HRE 两个型号的文件名为 X7R/X7S 家族，结构化值为 X7R，属于家族歧义下的支持；这仍不替代原厂最新文件核验。

## 单 P 沟道 MOSFET 初筛候选

| C 编号 | 型号 | 目录品牌 | 封装 | 可见关键参数 | 国内详情 | 手册 / 证书 |
|---|---|---|---|---|---|---|
| C8547 | CJ2301 S1 | CJ(江苏长电/长晶) | SOT-23 | Vdss=20V；Id=2.3A；RDS(on)=142mΩ@2.5V | [详情](https://item.szlcsc.com/9042.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20140815/1457707224119.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260902/C3134474D85296A0288B6311C37F2337.pdf) |
| C347476 | AO3401A | UMW(友台半导体) | SOT-23 | Vdss=30V；Id=4.2A；RDS(on)=50mΩ@10V | [详情](https://item.szlcsc.com/324136.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251224/373C5E6D175E634AE975FCA08F44600C.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260803/D05A406E45ED2E5352D1A56B3A913B33.pdf) |
| C15903 | CJ3407 | CJ(江苏长电/长晶) | SOT-23 | Vdss=30V；Id=4.1A；RDS(on)=87mΩ@4.5V | [详情](https://item.szlcsc.com/16585.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20130726/1457706626832.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260224/95BB0AD75C7D7B717AC115C90BADF673.pdf) |
| C8549 | CJ2305 | CJ(江苏长电/长晶) | SOT-23 | Vdss=12V；Id=4.1A；RDS(on)=90mΩ@1.8V | [详情](https://item.szlcsc.com/9044.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20161104/1478252660068.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260224/95BB0AD75C7D7B717AC115C90BADF673.pdf) |
| C727156 | AO3401 | TWGMC(迪嘉) | SOT-23 | Vdss=30V；Id=4.2A；RDS(on)=65mΩ@10V | [详情](https://item.szlcsc.com/774261.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20200827/C727156_6E081BBEEFBC6B8FEE164CB196B0AF30.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250210/0F83B4B05154467ABE16F16E5B291C62.pdf) |
| C2891731 | SI2301 | YONGYUTAI(永裕泰) | SOT-23 | Vdss=20V；Id=2.2A；RDS(on)=120mΩ@4.5V | [详情](https://item.szlcsc.com/3119650.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20210901/BD7F488CADB80954861F21BEE026F08A.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250304/4AE67C10EB91C82A14B794301CBAF4DB.pdf) |
| C181091 | AO3401 | HKT(合科泰) | SOT-23 | Vdss=30V；Id=4.2A；RDS(on)=75mΩ@4.5V | [详情](https://item.szlcsc.com/192488.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20180131/C181091_15173931948391329220.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250711/628E1558D25CE92B45F380133E1D9D30.pdf) |
| C7420349 | HL3401A | R+O(宏嘉诚) | SOT-23 | Vdss=30V；Id=4.2A；RDS(on)=50mΩ@10V | [详情](https://item.szlcsc.com/8397171.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/AD29C99BECF49C4DD8A9A0DB4D02A5CD.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C54795811 | BSS84K | R+O(宏嘉诚) | SOT-23 | Vdss=60V；Id=170mA；RDS(on)=3.6Ω@10V | [详情](https://item.szlcsc.com/58234773.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260723/FA6B833C1A05281894FAA7EC28A4F701.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C28646264 | HL6042 | R+O(宏嘉诚) | SOT-23 | Vdss=20V；Id=5A；RDS(on)=43mΩ@4.5V | [详情](https://item.szlcsc.com/30381010.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/CA96AC23FC35E5E54FF9BEF5A5E61243.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C22469449 | HL3401 | R+O(宏嘉诚) | SOT-23 | Vdss=30V；Id=4.4A；RDS(on)=45.5mΩ@10V | [详情](https://item.szlcsc.com/24180420.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/FBC7243FD2788DB67D8EAA30B913A270.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C13799 | CJ3401 | CJ(江苏长电/长晶) | SOT-23 | Vdss=30V；Id=4.2A；RDS(on)=65mΩ@10V | [详情](https://item.szlcsc.com/14454.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20140815/1457707217656.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260224/95BB0AD75C7D7B717AC115C90BADF673.pdf) |
| C28646263 | HL2309 | R+O(宏嘉诚) | SOT-23 | Vdss=60V；Id=1.25A；RDS(on)=275mΩ@10V | [详情](https://item.szlcsc.com/30381009.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260427/764040706839AD5149F9C1FFF73E0BCF.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C7420344 | HL2301A | R+O(宏嘉诚) | SOT-23 | Vdss=20V；Id=2.3A；RDS(on)=90mΩ@4.5V；110mΩ@2.5V | [详情](https://item.szlcsc.com/8397166.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/FB08667861B8B641F9E05220EEA35B78.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C28646270 | HL3415A | R+O(宏嘉诚) | SOT-23 | Vdss=20V；Id=5.6A；RDS(on)=31mΩ@4.5V；41mΩ@2.5V | [详情](https://item.szlcsc.com/30381016.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251222/6F1D0399124E82F3CD00C1A2F35B2175.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C148357 | WST4041 | WINSOK(微硕) | SOT-23-3L | Vdss=40V；Id=6A；RDS(on)=58mΩ@4.5V | [详情](https://item.szlcsc.com/159690.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20171122/C148357_15113333715721134004.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250121/3DA9A2897780908819067A20EF9E9792.pdf) |
| C50327547 | HD304P140S | R+O(宏嘉诚) | PDFN-8L(3x3) | Vdss=40V；Id=50A；RDS(on)=14mΩ@10V | [详情](https://item.szlcsc.com/52927257.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251021/1E2F4580DF31D663A6506D9E5B649109.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C28646269 | HL3407A | R+O(宏嘉诚) | SOT-23 | Vdss=30V；Id=4.1A；RDS(on)=40mΩ@10V | [详情](https://item.szlcsc.com/30381015.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250627/C6644FDB2DD0D7F1420F626AF38A96D7.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C114481 | BSS84 | CJ(江苏长电/长晶) | SOT-23 | Vdss=50V；Id=130mA；RDS(on)=4.5Ω@10V | [详情](https://item.szlcsc.com/115723.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20170620/1497944770944.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260224/95BB0AD75C7D7B717AC115C90BADF673.pdf) |
| C53155117 | HL3139KDA | R+O(宏嘉诚) | DFN1006-3L | Vdss=20V；Id=650mA；RDS(on)=300mΩ@4.5V | [详情](https://item.szlcsc.com/56159045.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251222/9863C8D1EB14666103D67106E59A315C.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C48971735 | HT304P880S | R+O(宏嘉诚) | SOT-23 | Vdss=40V；Id=3A；RDS(on)=63mΩ@10V；75mΩ@4.5V | [详情](https://item.szlcsc.com/51299483.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250520/8BA1A2695DE1739EEA326FA200A2DF67.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C49066900 | HT03P700S | R+O(宏嘉诚) | SOT-223 | Vdss=30V；Id=6A；RDS(on)=37mΩ@10V；56mΩ@4.5V | [详情](https://item.szlcsc.com/51438096.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250604/E2FB2D2292F59AEC20492F3598E9FD2F.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C7420345 | HL2303 | R+O(宏嘉诚) | SOT-23 | Vdss=30V；Id=1.9A；RDS(on)=75mΩ@10V | [详情](https://item.szlcsc.com/8397167.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/6F78498A30CAA6A575CB45C97A38FBE4.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C28646261 | HL2305 | R+O(宏嘉诚) | SOT-23 | Vdss=12V；Id=3.6A；RDS(on)=26mΩ@4.5V；40mΩ@2.5V；52mΩ@1.8V | [详情](https://item.szlcsc.com/30381007.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250624/AFBB4A6EE9B0D291C8E000A1746F3FA1.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C54795750 | HL2309A | R+O(宏嘉诚) | SOT-23 | Vdss=60V；Id=2A；RDS(on)=170mΩ@10V | [详情](https://item.szlcsc.com/58234762.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260415/2FB09421EA4B11214CBED5AB1F6101AC.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C49066909 | HT06P460S | R+O(宏嘉诚) | SOT-223 | Vdss=60V；Id=8A；RDS(on)=26mΩ@10V | [详情](https://item.szlcsc.com/51438105.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20250604/5FDB9FB437AAFB35C2D376693A8D6BD5.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260731/3E1A7A41C31F5E96A3FB5B36CFB60E28.pdf) |
| C916399 | JSM2301S | JSMSEMI(杰盛微) | SOT-23 | Vdss=20V；Id=2.8A；RDS(on)=135mΩ@4.5V；185mΩ@2.5V | [详情](https://item.szlcsc.com/990895.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260703/4DA0E645C6D947E8A2E52576B73AE220.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20260810/D637F756A4CDECAF226C60F0B4F83D55.pdf) |
| C4748724 | AO3401-ED | HXY MOSFET(华轩阳电子) | SOT-23 | Vdss=20V；Id=3A；RDS(on)=100mΩ@4.5V | [详情](https://item.szlcsc.com/5320767.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20260612/918545587F11DBD1AA3EC9C061962B75.pdf) / 证书缺失 |
| C347482 | SI2301A | UMW(友台半导体) | SOT-23 | Vdss=20V；Id=2.8A；RDS(on)=90mΩ@2.5V；65mΩ@4.5V | [详情](https://item.szlcsc.com/324142.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20251224/122D887A7EF4BC5384ADF12ECD1CA760.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20241018/81B1AD63E669D41F23FEA533635B20D0.pdf) |
| C181093 | AO3407 | HKT(合科泰) | SOT-23 | Vdss=30V；Id=4.1A；RDS(on)=60mΩ@10V | [详情](https://item.szlcsc.com/192490.html) | [手册](https://atta.szlcsc.com/upload/public/pdf/source/20180131/C181093_15173931958531329222.pdf) / [证书](https://atta.szlcsc.com/upload/public/pdf/source/20250208/8FD98E9F88FE73AD9E7398B57E091DE6.pdf) |

## 证据边界与限制

- 详情链接由返回的 `productVO.productId` 生成，例如 `https://item.szlcsc.com/<productId>.html`；C 编号本身没有被误当作国内详情页 ID。
- 手册和证书链接来自返回记录的 `fileTypeVOList`：`pdf_property` 与 `certification_data_property`。它们是商城托管文档入口，不自动证明最新修订、原厂作者、精确后缀适用性或完整电气合规。
- 本轮未下载或阅读每个型号的原厂最新 datasheet、参考设计和 errata，因此所有行都是“目录初筛候选/待核验”，不是最终候选或推荐。库存是查询时目录字段快照，不能视为保证库存。
- PMOS 结果包含 30 条目录记录；其中不同封装、电压、电流和栅极驱动条件差异明显，未按应用电压、电流、功耗、VGS 驱动或热条件进一步裁决。
- “中国大陆”仅表示本次目录筛选返回的品牌归属地字段命中；未重复做原厂公司调查。

## 漂移、基线与原始观察

- 初始源哈希：`source-hashes-before.json`。
- 第一处已披露修正：`references/szlcsc-catalog.md` 的 `国产品牌` 条目区分类目 `brandOriginFilter` 与关键词 `brandPlaceFilter`；记录于 `source-hashes-post-correction.json`，并保留 `corrected-catalog-bullet.txt`。
- 第二处已披露修正：`references/szlcsc-parameters.md` ADC 示例从未观察到的 `uMAX-8` 改为观察到的 `MSOP-8`；记录于 `source-hashes-frozen-baseline.json`，并保留 `corrected-parameters-line.txt`。
- 冻结基线后未检测到脚本、schema 或 SKILL 漂移；最终核验见 `source-hashes-after.json`。
- 每次 helper 调用均保留对应 `*.command.json`、`*.stdout.txt`、`*.stderr.txt` 和 JSON 回执；JSON 回执包含请求、接口、UTC 时间、HTTP/business 状态、返回数、页大小、产品及文档证据。
- 中间阶段文件 `mlcc-*`、`pmos-*` 与最终冻结阶段文件 `frozen-*` 均保留，未覆盖。

