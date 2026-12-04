---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# szlcsc catalog and filter metadata

This is a dated routing snapshot for the domestic `szlcsc.com` catalog. It was extracted from the built-in browser DOM at `https://www.szlcsc.com/catalog.html` on 2026-10-19 (Asia/Shanghai), then cross-checked against the already tested search endpoints. It is catalog navigation metadata, not an electrical authority. Revalidate after a storefront redesign or when a link no longer resolves.

The catalog page exposes stable-looking numeric paths such as `/catalog/312.html`; this Skill caches them to avoid rediscovery. IDs are still treated as observed metadata rather than a permanent public API contract. The scope below covers common electronic components and omits connectors, mechanical products, tools, office goods, industrial supplies and general consumables.

## Endpoint and syntax

For parameter-first selection of MLCC, resistors, MOSFETs, ADCs and LDOs, read [szlcsc parameter encoding and value lists](szlcsc-parameters.md). It supplies the checked per-category `param_*` IDs, blank-keyword examples and document extraction rules.

- Category pages use `https://list.szlcsc.com/catalog/<id>.html`.
- Category-page queries use `POST https://list.szlcsc.com/category/product`.
- Keyword/search queries use `POST https://so.szlcsc.com/query/product`.
- The local dependency-free helper is [scripts/szlcsc-search.mjs](../scripts/szlcsc-search.mjs); it calls the domestic endpoint directly and does not require the community MCP checkout or MCP SDK.
- Multiple values observed on the category endpoint use ASCII `$`, not comma. For example: `brandIdFilter: "11714$63$13046$17158"` and `standardFilter: "0402$0603"`.
- Comma-separated forms returned HTTP 200 and business code 200 but zero records in the tested MLCC replay. Require a non-empty, identity-checked result rather than trusting HTTP success.
- `国产品牌` uses `brandOriginFilter: "中国大陆$中国台湾"` on the category page and `brandPlaceFilter: "中国大陆$中国台湾"` on the keyword page. For mainland-only selection, use `brandPlaceFilter: "中国大陆"`; see the 2026-10-20 parameter reference for the separate request paths.

## Verified special cases

| Catalog | ID | Route | Evidence |
| --- | ---: | --- | --- |
| 电容 | `312` | category page | directory DOM |
| 贴片电容（MLCC） | `313` | category page and tested category API | DOM + live replay |
| 线性稳压器（LDO） | `387` | keyword/search and tested search API | DOM + live replay |

MLCC brand IDs from its aggregation: `CCTC(三环)=11714`, `FH(风华)=63`, `FOJAN(富捷)=13046`, `LEACAP(利容)=17158`.

## Common catalog map

The child rows are the most useful routing entries for embedded design and BOM work. Parent IDs are included so a caller can choose a category before applying category-specific parameters.

### Passives

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 电容 | 312 | 贴片电容(MLCC) | 313 |
| 电容 | 312 | 贴片型铝电解电容 | 418 |
| 电容 | 312 | 钽电容 | 314 |
| 电容 | 312 | 固态电容 | 927 |
| 电容 | 312 | 安规电容 | 477 |
| 电容 | 312 | 超级电容器 | 970 |
| 电容 | 312 | 排容 | 11087 |
| 电容 | 312 | 薄膜电容 | 982 |
| 电容 | 312 | 可调电容 | 552 |
| 电阻 | 308 | 贴片电阻 | 439 |
| 电阻 | 308 | 电流采样电阻/分流器 | 909 |
| 电阻 | 308 | 排阻 | 311 |
| 电阻 | 308 | 可调电阻/电位器 | 520 |
| 电阻 | 308 | NTC热敏电阻 | 435 |
| 电阻 | 308 | PTC热敏电阻 | 541 |
| 电阻 | 308 | 压敏电阻 | 482 |
| 电感/线圈/变压器 | 316 | 贴片电感 | 337 |
| 电感/线圈/变压器 | 316 | 功率电感 | 544 |
| 电感/线圈/变压器 | 316 | 一体成型电感 | 14722 |
| 电感/线圈/变压器 | 316 | 电源变压器 | 636 |
| 电感/线圈/变压器 | 316 | 磁珠 | 527 |
| 磁珠/滤波器/EMI优化 | 10991 | 磁珠 | 527 |
| 磁珠/滤波器/EMI优化 | 10991 | 共模滤波器 | 640 |
| 磁珠/滤波器/EMI优化 | 10991 | EMC滤波器 | 11060 |
| 磁珠/滤波器/EMI优化 | 10991 | EMI滤波器(RC,LC网络) | 11057 |
| 磁珠/滤波器/EMI优化 | 10991 | 陶瓷滤波器 | 10994 |

MLCC package values are category strings such as `0402`, `0603`, `0805`; they are not universal IC package IDs.

### Diodes, transistors and protection

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 二极管 | 319 | 稳压二极管 | 321 |
| 二极管 | 319 | 肖特基二极管 | 373 |
| 二极管 | 319 | 通用二极管 | 370 |
| 二极管 | 319 | 整流桥 | 375 |
| 二极管 | 319 | 快恢复/高效率二极管 | 372 |
| 二极管 | 319 | 开关二极管 | 377 |
| 二极管 | 319 | 超势垒整流器(SBR) | 11195 |
| 二极管 | 319 | 静电和浪涌保护(TVS/ESD) | 526 |
| 二极管 | 319 | 发光二极管/LED | 528 |
| 三极管/MOS管/晶体管 | 320 | 场效应管(MOSFET) | 381 |
| 三极管/MOS管/晶体管 | 320 | 三极管(BJT) | 326 |
| 三极管/MOS管/晶体管 | 320 | 数字晶体管 | 562 |
| 三极管/MOS管/晶体管 | 320 | IGBT管/模块 | 924 |
| 三极管/MOS管/晶体管 | 320 | 结型场效应管(JFET) | 11157 |
| 三极管/MOS管/晶体管 | 320 | 达林顿管 | 464 |
| TVS/保险丝/板级保护 | 395 | 自恢复保险丝 | 11042 |
| TVS/保险丝/板级保护 | 395 | 一次性保险丝 | 11022 |
| TVS/保险丝/板级保护 | 395 | 气体放电管(GDT) | 11196 |
| TVS/保险丝/板级保护 | 395 | 静电和浪涌保护(TVS/ESD) | 526 |
| TVS/保险丝/板级保护 | 395 | 浪涌保护器 | 11314 |

### Power and analog ICs

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 电源管理 | 380 | 线性稳压器(LDO) | 387 |
| 电源管理 | 380 | DC-DC电源芯片 | 484 |
| 电源管理 | 380 | AC-DC控制器和稳压器 | 483 |
| 电源管理 | 380 | 电压基准芯片 | 486 |
| 电源管理 | 380 | 监控和复位芯片 | 934 |
| 电源管理 | 380 | 功率电子开关 | 969 |
| 电源管理 | 380 | 电池管理 | 612 |
| 电源管理 | 380 | 专业电源管理(PMIC) | 485 |
| 电源管理 | 380 | 电荷泵 | 13474 |
| 电源管理 | 380 | 电机驱动芯片 | 611 |
| 电源管理 | 380 | LED驱动 | 583 |
| 电源管理 | 380 | 栅极驱动芯片 | 11065 |
| 运算放大器/比较器 | 515 | 运算放大器 | 516 |
| 运算放大器/比较器 | 515 | 比较器 | 517 |
| 运算放大器/比较器 | 515 | 差分运放 | 604 |
| 运算放大器/比较器 | 515 | 仪表放大器 | 594 |
| 运算放大器/比较器 | 515 | 精密运放 | 597 |
| 运算放大器/比较器 | 515 | 电流感应放大器 | 11261 |
| ADC/DAC/数据转换 | 601 | 模数转换芯片ADC | 614 |
| ADC/DAC/数据转换 | 601 | 数模转换芯片DAC | 615 |
| ADC/DAC/数据转换 | 601 | 数字电位器 | 620 |
| ADC/DAC/数据转换 | 601 | 模拟前端(AFE) | 11296 |
| ADC/DAC/数据转换 | 601 | 直接数字频率合成(DDS) | 861 |

### MCU, memory and digital logic

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 单片机/微控制器 | 470 | 单片机(MCU/MPU/SOC) | 11329 |
| 单片机/微控制器 | 470 | 数字信号处理器(DSP/DSC) | 11328 |
| 单片机/微控制器 | 470 | 可编程逻辑器件(CPLD/FPGA) | 11330 |
| 存储器 | 500 | EEPROM | 502 |
| 存储器 | 500 | NOR FLASH | 501 |
| 存储器 | 500 | NAND FLASH | 11266 |
| 存储器 | 500 | 静态随机存取存储器(SRAM) | 503 |
| 存储器 | 500 | 同步动态随机存取内存(SDRAM) | 11043 |
| 存储器 | 500 | 铁电存储器(FRAM) | 504 |
| 逻辑器件 | 487 | 逻辑门 | 11104 |
| 逻辑器件 | 487 | 缓冲器/驱动器/收发器 | 11105 |
| 逻辑器件 | 487 | 转换器/电平移位器 | 11098 |
| 逻辑器件 | 487 | 信号开关/编解码器/多路复用器 | 11100 |
| 逻辑器件 | 487 | 移位寄存器 | 11102 |
| 逻辑器件 | 487 | FIFO存储器 | 11310 |

### Sensors and optoelectronics

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 传感器 | 513 | 压力传感器 | 11046 |
| 传感器 | 513 | 温度传感器 | 585 |
| 传感器 | 513 | 温湿度传感器 | 922 |
| 传感器 | 513 | 图像传感器 | 587 |
| 传感器 | 513 | 环境光传感器 | 923 |
| 传感器 | 513 | 位置传感器 | 11123 |
| 传感器 | 513 | 姿态传感器/陀螺仪 | 588 |
| 传感器 | 513 | 气体传感器 | 11044 |
| 传感器 | 513 | 电流传感器 | 11095 |
| 传感器 | 513 | 接近传感器 | 11284 |
| 传感器 | 513 | 触摸芯片 | 902 |
| 传感器 | 513 | 超声波收发器 | 11146 |
| 磁传感器 | 13511 | 线性霍尔传感器 | 11086 |
| 磁传感器 | 13511 | 磁性角度传感器 | 13512 |
| 磁传感器 | 13511 | 霍尔开关 | 13513 |
| 磁传感器 | 13511 | 3D磁传感器 | 13514 |
| 光电器件 | 450 | 光电晶体管 | 11291 |
| 光电器件 | 450 | 光电二极管 | 451 |
| 光电器件 | 450 | 红外发射管 | 639 |
| 光耦 | 13434 | 栅极驱动光耦 | 13394 |
| 光耦 | 13434 | 逻辑输出光耦 | 11288 |
| 光耦 | 13434 | 晶体管输出光耦 | 351 |
| 光耦 | 13434 | 固态继电器(MOS输出) | 919 |

### Clocks and interfaces

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 时钟和定时 | 493 | 实时时钟(RTC) | 499 |
| 时钟和定时 | 493 | 时钟缓冲器/驱动器/分配器 | 11108 |
| 时钟和定时 | 493 | 时钟发生器/频率合成器/PLL | 11109 |
| 时钟和定时 | 493 | 定时器/计时器 | 11325 |
| 振荡器/谐振器 | 348 | 无源晶振 | 537 |
| 振荡器/谐振器 | 348 | 有源晶振 | 364 |
| 振荡器/谐振器 | 348 | 陶瓷谐振器(无源) | 530 |
| 振荡器/谐振器 | 348 | 温度补偿晶体振荡器(TCXO) | 11255 |
| 振荡器/谐振器 | 348 | 压控晶体振荡器(VCXO) | 11254 |
| 通信接口芯片 | 575 | RS-485/RS-422芯片 | 578 |
| 通信接口芯片 | 575 | RS232芯片 | 577 |
| 通信接口芯片 | 575 | CAN收发器 | 606 |
| 通信接口芯片 | 575 | USB转换芯片 | 576 |
| 通信接口芯片 | 575 | 以太网收发器 | 579 |
| 通信接口芯片 | 575 | LIN收发器 | 11119 |
| 通信接口芯片 | 575 | I/O扩展器 | 11114 |
| 通信接口芯片 | 575 | 模拟开关/多路复用器 | 618 |

### Isolation and filtering

| Parent | ID | Common child | Child ID |
| --- | ---: | --- | ---: |
| 信号隔离器件 | 13433 | 数字隔离器 | 581 |
| 信号隔离器件 | 13433 | 隔离式RS485/422收发器 | 13438 |
| 信号隔离器件 | 13433 | 隔离式CAN收发器 | 13439 |
| 信号隔离器件 | 13433 | 隔离式I2C | 13440 |
| 信号隔离器件 | 13433 | 隔离式ADC | 13441 |
| 信号隔离器件 | 13433 | 隔离式SPI | 13448 |
| 磁珠/滤波器/EMI优化 | 10991 | 磁珠 | 527 |
| 磁珠/滤波器/EMI优化 | 10991 | 共模滤波器 | 640 |
| 磁珠/滤波器/EMI优化 | 10991 | EMC滤波器 | 11060 |
| 磁珠/滤波器/EMI优化 | 10991 | EMI滤波器(RC,LC网络) | 11057 |

## Package policy

Package values are category-specific. MLCC uses values such as `0402`, `0603` and `0805`; IC categories must expose and use their own exact catalog strings. The user accepts WSON and DFN hand soldering when the exact exposed pad, land pattern, thermal-pad method and rework constraints are checked. BGA, WLCSP, LGA and ultra-fine-pitch packages remain deprioritized. Catalog package selection never replaces reading the exact manufacturer's package drawing and recommended land pattern.

## Evidence boundary

The directory page establishes names, links and observed IDs. Under the default sourcing profile, the storefront's brand-region classification is accepted as the brand filter result; no second origin check is required. It still does not prove electrical suitability, current availability, document freshness or a final component recommendation. Preserve the exact catalog URL, classification and check date when using an ID in a selection report.
