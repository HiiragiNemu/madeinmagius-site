// Centralized Monetization & Support Hub Configuration
// Update URLs here ONCE -> every APK, Windows EXE, website, and GitHub FUNDING.yml
// pointing to /support/ immediately reflects the new checkout/sponsor links!

export const SUPPORT_CONFIG = {
  brandName: 'MADE IN MAGIUS',
  authorName: 'HiiragiNemu',
  githubUrl: 'https://github.com/HiiragiNemu',
  bilibiliUrl: 'https://space.bilibili.com/625821',

  // REQUIRED FOR CREEM.IO LIVE APPROVAL:
  // Set this to the EXACT support email registered in your Creem.io dashboard.
  supportEmail: '',

  // China Mainland rail (WeChat Pay / Alipay)
  afdianUrl: 'https://www.ifdian.net/a/madeinmagius',

  // Global rail via Creem.io (Visa / Mastercard / Apple Pay / Google Pay / Alipay -> CNY payout)
  // Paste your Creem.io tip / storefront URL here after registering at https://www.creem.io/
  creemTipUrl: '',

  // Optional direct Creem.io product checkout URLs (matched by ?app=<id>)
  products: {
    droiddrive: {
      name: 'DroidDrive',
      priceGlobal: '$14.99 USD',
      priceCn: '¥29 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': 'Windows 原生安卓虚拟磁盘（X:\\）+ USB/Wi-Fi 自动热切换 + 右键一键快传（零 Root / 零手机端 App）',
        'zh-TW': 'Windows 原生 Android 虛擬磁碟（X:\\）+ USB/Wi-Fi 自動熱切換 + 右鍵一鍵快傳（免 Root）',
        'en': 'Native Windows virtual drive (X:\\) for any non-root Android phone over Wi-Fi & USB — zero Android APK, 64-bit streaming, Explorer Quick Send.',
        'ja': 'Root不要・スマホ側アプリ不要で Android を Windows 仮想ドライブ (X:\\) として無線/USB マウント。',
      },
    },
    periguard: {
      name: 'PeriGuard',
      priceGlobal: '$9.99 USD',
      priceCn: '¥19 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': '48 KB 零臃肿无线键鼠电量监控与防双击守护（替代 Razer Synapse / G HUB / Armoury Crate）',
        'zh-TW': '48 KB 零臃腫無線鍵鼠電量監控與防連點守護（取代各大廠驅動）',
        'en': '48 KB native Windows wireless mouse/keyboard HID battery monitor & debounce guard (Razer / Logitech / ROG / BLE) — replace bloated OEM suites.',
        'ja': '48 KB 超軽量ワイヤレスマウス・キーボード電池残量監視 & チャタリング防止ツール。',
      },
    },
    pregameflush: {
      name: 'PreGameFlush',
      priceGlobal: '$7.99 USD',
      priceCn: '¥15 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': 'Windows 11 游戏前显存与 DWM 合成器泄漏一键清理（保留 HAGS / DLSS 帧生成）',
        'zh-TW': 'Windows 11 遊戲前顯存與 DWM 洩漏一鍵清理（保留 HAGS / DLSS 畫格生成）',
        'en': 'Honest Windows 11 pre-game VRAM & DWM compositor leak cleaner — reclaims VRAM while preserving HAGS and DLSS Frame Generation.',
        'ja': 'Windows 11 ゲーム起動前の VRAM・DWM メモリリーク解放ツール（HAGS / DLSS 対応）。',
      },
    },
    sysrefresh: {
      name: 'SysRefresh (Android)',
      priceGlobal: '$5.99 USD',
      priceCn: '¥12 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': '免 Root Shizuku 安卓后台净化、桌面显存泄漏与输入法卡死无感自愈工具',
        'zh-TW': '免 Root Shizuku Android 背景淨化與系統健康自癒工具',
        'en': 'Zero-polling Shizuku background suppressor & system health self-healer for near-stock Android 10–16 (no root required).',
        'ja': 'Root不要 Shizuku ベースの Android 10–16 バックグラウンド抑制＆システム健全化ツール。',
      },
    },
    rtx5070ti: {
      name: 'NVAutoOC (RTX 50/40)',
      priceGlobal: '$9.99 USD',
      priceCn: '¥19 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': '34 KB 原生 NVML 显卡自动超频、休眠/TDR 掉驱动自愈与 0RPM 智能风扇守护',
        'zh-TW': '34 KB 原生 NVML 顯卡自動超頻、休眠/TDR 自癒與 0RPM 智慧風扇守護',
        'en': '34 KB zero-bloat NVML auto-overclock, sleep/TDR self-healing OC watchdog, and 0RPM smart fan daemon for NVIDIA RTX GPUs.',
        'ja': '34 KB 超軽量 NVML GPU 自動OC・スリープ復帰自癒・0RPM スマートファン常駐ツール。',
      },
    },
    winrust: {
      name: 'WinRust',
      priceGlobal: '$19.99 USD',
      priceCn: '¥39 CNY',
      billing: 'one-time',
      creemUrl: '',
      afdianUrl: 'https://www.ifdian.net/a/madeinmagius',
      desc: {
        'zh-CN': 'Rust 原生高性能 Windows 桌面 Shell 替代套件（任务栏、文件管理、NTFS 秒搜、任务管理）',
        'zh-TW': 'Rust 原生高效能 Windows 桌面 Shell 替代套件',
        'en': 'High-performance native Rust Windows shell suite: taskbar, file manager, instant NTFS search, task manager, and disk cleaner.',
        'ja': 'Rust 製高速 Windows シェル代替スイート（タスクバー・ファイラー・NTFS 即時検索）。',
      },
    },
  },
};
