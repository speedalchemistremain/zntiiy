> 📡 **free trading signals — daily picks** · [open →](https://194-242-56-10.sslip.io/m/gh)

# ERGOU QUANT · Ergou Quant Lab V1.0 (Desktop Client · Real Market Data Edition)

> **Electron native desktop client + local Python quant engine** · Dual modes: Smart Investing + Professional Research · Real quotes and forward-adjusted historical daily bars for US stocks, A-shares, and HK stocks · Real historical backtesting and Alpha factor lab · Institutional-grade risk attribution · Automated paper-trading command center

[![Desktop](https://img.shields.io/badge/Desktop-Electron%20Frameless%20App-2563eb)](https://www.electronjs.org/)
[![Backend](https://img.shields.io/badge/Engine-FastAPI%20%2B%20NumPy%20%2B%20SQLite-009688)](https://fastapi.tiangolo.com/)
[![Data](https://img.shields.io/badge/Data-Real%20Market%20Failover%20Provider-10b981)](#真实多数据源与故障切换架构)

---

## Core Features

### 1. Native desktop client experience (Electron + locally hosted Python engine)
- **Frameless, dark, institutional-grade window**: draggable top title bar + native `— □ ×` window controls (matching the original desktop terminal look).
- **Zero manual engine setup**: launching the desktop client automatically spins up the local Python FastAPI unified finance engine, and shuts the process down on exit.
- **System tray background operation**: minimize to the Windows system tray to keep monitoring strategies and risk limits; one-click `.exe` installer packaging via `electron-builder`.

### 2. Real multi-source data with failover architecture (inspired by `ZhuLinsen/daily_stock_analysis`)
Located at `backend/app/data_provider/`, built on **priority-based multi-source failover + a local SQLite daily-bar cache**:
- **Primary data source (zero-config, free)**: Tencent Finance real-time quotes and forward-adjusted historical daily bars (supports **A-shares / US NASDAQ & NYSE / HK stocks / 6 major China-US indices**, with second-level batch fetching of real-time prices, change %, PE/PB/market cap, level-1 bid/ask book, and 320+ trading days of forward-adjusted daily bars).
- **Backup data source (automatic switch)**: Eastmoney Push2 forward-adjusted historical daily-bar endpoint.
- **Local SQLite persistence**: automatically caches all real daily bars in the `daily_bars` table; the UI footer and the data center support **one-click sync of the latest real market data**.
- **Adapters reserved for professional/institutional data sources**: supports detection and integration of **THS iFinD (`iFinDPy`)**, **broker miniQMT (`xtquant`)**, **Tushare Pro (`TUSHARE_TOKEN`)**, **EODHD (`EODHD_API_KEY`)**, and **AKShare / yfinance**.

### 3. Real quantitative computation engine (no more fake curves)
- **Real professional candlesticks**: all use real forward-adjusted daily bars (with real resampling to weekly/monthly), computing MA20/60/120, BOLL(20,2), MACD(12,26,9), RSI(14), and real historical volatility in real time.
- **Real historical daily-bar economic backtesting**: day-by-day Walk-Forward rebalancing on the real daily price matrix (strictly free of look-ahead bias), accounting for two-sided commissions, slippage, and costs; produces real equity curves, 95% confidence intervals, underwater drawdowns, rolling Sharpe, annual tables, and a 12-month real return heatmap; supports **natural-language strategy parsing and backtesting**.
- **Real Alpha factor lab**: directly computes cross-sectional **Spearman Rank IC, IC_IR, t-stat, multi-horizon decay curves at 1D/5D/10D/20D/60D, real long-short quintile (Q1–Q5) equity**, plus a safe custom factor expression sandbox.
- **Real covariance risk management and portfolio optimization**: based on the covariance matrix of real historical returns of holdings, computes real **VaR(95%), CVaR(95%), Beta, tracking error, information ratio, Euler variance risk contribution**, and Markowitz / risk-parity optimization.

---

## Eight professional modules and 75 core features

| Module | Module name | Key capabilities |
| :--- | :--- | :--- |
| **01** | **Market-wide investment research** | Market overview, sector heatmap, sector rotation, multi-factor stock screening, single-stock research, quad-sync professional candlesticks, financial valuation, and dynamic research pool |
| **02** | **Alpha research lab** | Long/short-horizon factor library, custom formula sandbox, real IC/IR, multi-horizon decay, correlation, quintile long-short returns, and out-of-sample validation |
| **03** | **Strategy and economic backtesting** | Multi-factor VQM, single-factor enhancement, natural-language strategy parsing, real historical daily-bar backtesting, trading costs, total-return benchmark, and strategy CSV export |
| **04** | **Smart investment decisions** | Principal/risk/horizon allocation, market-wide recommendations, **rationale (positive evidence) and risk warnings (counter-evidence)**, five-dimension investment checkup, AI investment assistant, and rebalancing suggestions |
| **05** | **Portfolio and risk management** | Risk-parity / max-Sharpe optimization, position and risk budgeting, concentration control, five major historical stress-test scenarios, variance risk contribution, attribution, and compliance monitoring |
| **06** | **Automated investing and trading** | Live strategy runtime cards with start/stop, simulated limit/market order matching, rebalancing-plan approval, dual-currency fund settlement, risk-limit monitoring, and one-click emergency trading halt |
| **07** | **Dual-market shared financial foundation** | Multi-source real quote collection, SQLite daily-bar store, China/US/HK trading calendars, unified CNY/USD dual-currency ledger, and FX management |
| **08** | **Professional product and operations** | Asset cockpit, one-click Markdown investment-daily report generation/export, research note archive, system-tray background operation, and V1 full-scope audit blueprint |

---

## Quick-start the desktop client

### Option 1: One-click launch of the Electron desktop app (recommended on Windows)
```powershell
.\launch-desktop.ps1
```
If dependencies aren't installed yet on first run, do the following once:
```powershell
# 1. 安装后端 Python 依赖
cd backend
python -m venv --system-site-packages .venv
.\.venv\Scripts\pip install -i https://pypi.tuna.tsinghua.edu.cn/simple -r requirements.txt

# 2. 构建前端界面
cd ..\frontend
npm install --registry=https://registry.npmmirror.com
npm run build

# 3. 安装 Electron 桌面运行时（国内镜像加速）
cd ..\desktop
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
npm install --registry=https://registry.npmmirror.com
npm start
```

### Option 2: Package a Windows `.exe` installer
```powershell
cd desktop
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
$env:ELECTRON_BUILDER_BINARIES_MIRROR="https://npmmirror.com/mirrors/electron-builder-binaries/"
npm run dist
```
Build artifacts are written to the `desktop/release/` directory.

### Run the full real-data backend test suite
```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

---

## Directory structure

```text
├── desktop/                         # Electron 原生桌面客户端
│   ├── main.js                      # 无边框窗口、系统托盘与 Python 引擎自动托管
│   ├── preload.js                   # 安全上下文桥接（窗口控制 IPC）
│   └── package.json                 # Electron 与 Windows NSIS .exe 打包配置
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI 主入口与全部 REST API
│   │   ├── database.py              # SQLite 双币账本、持仓、委托、工作区与日线库
│   │   ├── data_provider/           # 多数据源 Failover 采集层
│   │   │   ├── tencent_fetcher.py   # 腾讯财经实时报价 + 前复权日线 + 分时
│   │   │   ├── eastmoney_fetcher.py # 东方财富历史日线自动容灾源
│   │   │   ├── pro_adapters.py      # 同花顺 iFinD / 迅投 QMT / Tushare / EODHD 检测与适配
│   │   │   └── manager.py           # 优先级路由、并发同步与 SQLite 持久化缓存
│   │   └── engine/                  # 真实量化计算引擎（K线/回测/Alpha/风控/智能决策/模拟交易）
│   └── tests/test_api.py            # 全模块真实数据自动化测试套件
├── frontend/                        # React 19 + TypeScript + Tailwind v4 + ECharts 界面
├── launch-desktop.ps1               # Windows 一键启动原生桌面 App
└── start.ps1                        # 纯本地服务模式启动脚本
```

---

## 免责声明

本项目仅供量化研究学习、软件架构实践与模拟交易演示使用，不构成任何投资建议或收益承诺。


---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
