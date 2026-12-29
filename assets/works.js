// Set each URL only after its public destination has been verified. A public
// repository does not imply a release. Never infer a download from "latest".
export const STORIES_UNTOLD_RELEASE = {
  steamBuild: '2177499',
  repositoryUrl: '',
  downloadUrl: '',
};

export const FEARS_RELEASE = {
  repositoryUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh',
  version: '0.1.0-preview.11',
  tag: 'v0.1.0-preview.11',
  preview: true,
  releaseUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh/releases/tag/v0.1.0-preview.11',
  episodes: [
    {
      episode: 1,
      title: 'Home Alone',
      build: '12639265',
      filename: 'Fears-to-Fathom-EP1-Home-Alone-zh-CN-0.1.0-preview.11.zip',
      downloadUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh/releases/download/v0.1.0-preview.11/Fears-to-Fathom-EP1-Home-Alone-zh-CN-0.1.0-preview.11.zip',
      sha256: 'fc7759d39dcf05910c669107efbc3c7372bdaea265850e670d56f95e9a2631ec',
      size: 437327
    },
    {
      episode: 2,
      title: 'Norwood Hitchhike',
      build: '11738415',
      filename: 'Fears-to-Fathom-EP2-Norwood-Hitchhike-zh-CN-0.1.0-preview.11.zip',
      downloadUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh/releases/download/v0.1.0-preview.11/Fears-to-Fathom-EP2-Norwood-Hitchhike-zh-CN-0.1.0-preview.11.zip',
      sha256: '7b7b65a8c405d97b65e6bc78fe3f3bc20c0be55457ffe1565d34ae9520084952',
      size: 308352
    }
  ]
};

export const SUPPORTED_LOCALES = ['zh-Hans', 'ja', 'en'];

export function normalizeSiteLocale(value) {
  if (typeof value !== 'string') return null;
  const tag = value.trim();
  if (!tag) return null;
  if (tag === 'zh-Hans' || tag === 'ja' || tag === 'en') return tag;
  if (/^(?:zh|yue|cmn|wuu|nan)(?:[-_]|$)/i.test(tag)) return 'zh-Hans';
  if (/^ja(?:[-_]|$)/i.test(tag)) return 'ja';
  if (/^en(?:[-_]|$)/i.test(tag)) return 'en';
  return null;
}

export function detectSiteLocale(saved, nav = typeof navigator === 'undefined' ? null : navigator) {
  if (saved && Object.prototype.hasOwnProperty.call(WORKS_TEXT, saved)) return saved;
  const savedNorm = normalizeSiteLocale(saved);
  if (savedNorm) return savedNorm;
  const candidates = Array.isArray(nav?.languages) && nav.languages.length
    ? nav.languages
    : (nav?.language ? [nav.language] : []);
  for (const tag of candidates) {
    const matched = normalizeSiteLocale(tag);
    if (matched) return matched;
  }
  return 'en';
}

export const SITE_UI = {
  'zh-Hans': {
    bootLoading: '数据加载中',
    pixelTitle: '全局像素字体',
    fxLabel: 'FX · 特效',
    fxTitle: '逐项关闭 CRT 特效',
    homeAria: '返回 MAGIUS LINK 主页',
    languageLabel: '界面语言',
    folders: {
      home: '魔法纪录 / EXEDRA TW / JP',
      works: '开发作品',
      netease: '歌单导出',
      pixiv: '标签共现与客户端',
      about: 'MadeInMagius',
    },
    expand: '展开',
    collapse: '收起',
    menu: '子菜单',
    openSite: '打开网站',
    download: 'DOWNLOAD',
    installUserscript: '安装到油猴',
    downloadScript: '下载脚本文件',
    downloadPending: '下载信息尚未就绪，请稍后重试。',
    metaLoading: 'release metadata loading',
    docLoading: 'DOCUMENT LOADING...',
    allDownloads: '全部下载',
    toolsZip: '安装工具 ZIP',
    archivedGuide: '展开历史教程（仅适用于旧版本）',
    qqGroup: '加入群858083286',
    afdian: '爱发电',
    websitesTitle: '魔法纪录相关网站',
    websites: [
      { title: 'MAGIREADER', description: '魔法纪录剧情中日双语阅读网站' },
      { title: '角色称呼与身高查询', description: '魔法少女称呼关系搜索与身高对比网站' },
      { title: 'MAGIUS 3D VIEWER', description: 'Magia Exedra 3D 网站' },
      { title: 'LIVE2D / ADV', description: '魔法纪录 / Magia Exedra Live2D 和战斗小人网站，含剧情播放功能' },
    ],
    subs: {
      home: {
        welcome: { label: '魔法纪录相关网站', note: '作品导航' },
        'magireco-private-server': { label: '魔法纪录中文化私服', note: '正式客户端 ' },
        'universal-adv-reader': { label: '通用 ADV 阅读网站', note: 'Narcissu / KANA' },
        'exedra-group': { label: 'EXEDRA TW / JP', note: '客户端与教程' },
        programs: { label: '资源比对与证据记录', note: '报告' },
        'reporting-records': { label: '事件截图与处理记录', note: '图集 / 来源' },
        contact: { label: 'CONTACT', note: '联系' },
      },
      exedra: {
        'exedra-downloads': { note: 'TW / JP / 工具', section: '下载与版本', tag: '下载' },
        'tw-client-113': { note: '版本说明', section: '下载与版本', tag: '版本' },
        'tw-mumu': { note: '完整教程', section: '中文教程', tag: '教程' },
        'tw-phone': { note: '完整教程', section: '中文教程', tag: '教程' },
        'jp-android': { note: '完整教程', section: '中文教程', tag: '教程' },
        steam: { note: '安装与网络', section: '中文教程', tag: '教程' },
        'tw-mumu-en': { note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
        'tw-phone-en': { note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
        integrity: { note: '校验与验证记录', section: '校验与排障', tag: '校验' },
        troubleshoot: { note: '常见问题', section: '校验与排障', tag: '排障' },
      },
      pixiv: {
        android: { note: '标签共现客户端' },
        userscript: { note: '一键复制 / 油猴' },
        webapp: { note: '网页版入口' },
        'pixiv-guide': { note: '完整使用说明' },
      },
      netease: {
        'android-full': { note: '完整版 APK' },
        windows: { note: '免安装 ZIP' },
        python: { note: 'ZIP / wheel' },
        'netease-verify': { note: '清单 / 签名' },
        'netease-guide': { note: '完整使用说明' },
      },
      about: {
        profile: { note: 'MadeInMagius' },
        'contact-about': { note: '外部入口' },
      },
    },
  },
  ja: {
    bootLoading: 'データ読込中',
    pixelTitle: 'グローバルピクセルフォント',
    fxLabel: 'FX · 効果',
    fxTitle: 'CRT 効果を個別にオフ',
    homeAria: 'MAGIUS LINK ホームに戻る',
    languageLabel: '表示言語',
    folders: {
      home: 'マギレコ / EXEDRA 台湾・日本版',
      works: '開発作品',
      netease: 'プレイリスト出力',
      pixiv: 'タグ共起・クライアント',
      about: 'MadeInMagius',
    },
    expand: '開く',
    collapse: '閉じる',
    menu: 'サブメニュー',
    openSite: 'サイトを開く',
    download: 'ダウンロード',
    installUserscript: 'Tampermonkey に導入',
    downloadScript: 'スクリプトをダウンロード',
    downloadPending: 'ダウンロード情報の準備ができていません。しばらくしてから再試行してください。',
    metaLoading: 'リリースメタデータ読込中',
    docLoading: 'ドキュメント読込中...',
    allDownloads: 'すべてのダウンロード',
    toolsZip: 'ツール ZIP',
    archivedGuide: '過去のガイドを開く（旧バージョン向け）',
    qqGroup: 'QQグループ 858083286 に参加',
    afdian: 'Afdian（支援）',
    websitesTitle: 'マギアレコード関連サイト',
    websites: [
      { title: 'MAGIREADER', description: 'マギアレコードのストーリー中日バイリンガル閲覧サイト' },
      { title: 'キャラクター呼称・身長検索', description: '魔法少女の呼称関係検索と身長比較サイト' },
      { title: 'MAGIUS 3D VIEWER', description: 'Magia Exedra 3D モデル・シーンビューアー' },
      { title: 'LIVE2D / ADV', description: 'マギアレコード / Magia Exedra Live2D・バトルSDビューアー（ADV再生対応）' },
    ],
    subs: {
      home: {
        welcome: { label: 'マギレコ関連サイト', note: '作品ナビ' },
        'magireco-private-server': { label: 'マギレコ中国語化私服', note: '正式クライアント ' },
        'universal-adv-reader': { label: '汎用 ADV リーダー', note: 'Narcissu / KANA' },
        'exedra-group': { label: 'EXEDRA TW / JP', note: 'クライアント・ガイド' },
        programs: { label: 'リソース比較・証拠記録', note: 'レポート' },
        'reporting-records': { label: '経緯スクショ・処理記録', note: '画像・出典' },
        contact: { label: 'CONTACT', note: '連絡先' },
      },
      exedra: {
        'exedra-downloads': { note: '台湾版 / 日本版 / ツール', section: 'ダウンロード', tag: 'DL' },
        'tw-client-113': { note: 'バージョン情報', section: 'ダウンロード', tag: 'VER' },
        'tw-mumu': { note: '導入ガイド（中国語）', section: '中国語ガイド', tag: 'ZH' },
        'tw-phone': { note: '導入ガイド（中国語）', section: '中国語ガイド', tag: 'ZH' },
        'jp-android': { note: '導入ガイド（中国語）', section: '中国語ガイド', tag: 'ZH' },
        steam: { note: '導入とネットワーク（中国語）', section: '中国語ガイド', tag: 'ZH' },
        'tw-mumu-en': { note: '英語ガイド', section: '英語ガイド', tag: 'EN' },
        'tw-phone-en': { note: '英語ガイド', section: '英語ガイド', tag: 'EN' },
        integrity: { note: 'ハッシュ・検証記録', section: '検証・FAQ', tag: '検証' },
        troubleshoot: { note: 'よくある質問', section: '検証・FAQ', tag: 'FAQ' },
      },
      pixiv: {
        android: { note: 'タグ共起クライアント' },
        userscript: { note: 'コピー / Tampermonkey' },
        webapp: { note: 'Web 版入口' },
        'pixiv-guide': { note: '使い方ガイド' },
      },
      netease: {
        'android-full': { note: 'フル版 APK' },
        windows: { note: 'ポータブル ZIP' },
        python: { note: 'ZIP / wheel' },
        'netease-verify': { note: 'マニフェスト・署名' },
        'netease-guide': { note: '使い方ガイド' },
      },
      about: {
        profile: { note: 'MadeInMagius' },
        'contact-about': { note: '外部リンク' },
      },
    },
  },
  en: {
    bootLoading: 'Loading data',
    pixelTitle: 'Global pixel font',
    fxLabel: 'FX · Effects',
    fxTitle: 'Toggle CRT effects step by step',
    homeAria: 'Return to MAGIUS LINK home',
    languageLabel: 'Display language',
    folders: {
      home: 'Magia Record / Exedra TW & JP',
      works: 'Development projects',
      netease: 'Playlist exporter',
      pixiv: 'Tag co-occurrence & client',
      about: 'MadeInMagius',
    },
    expand: 'Expand',
    collapse: 'Collapse',
    menu: 'submenu',
    openSite: 'Open site',
    download: 'DOWNLOAD',
    installUserscript: 'Install in Tampermonkey',
    downloadScript: 'Download script file',
    downloadPending: 'Download info is not ready yet. Please retry later.',
    metaLoading: 'release metadata loading',
    docLoading: 'DOCUMENT LOADING...',
    allDownloads: 'All downloads',
    toolsZip: 'Tools ZIP',
    archivedGuide: 'Archived instructions · older versions only',
    qqGroup: 'Join QQ Group 858083286',
    afdian: 'Support on Afdian',
    websitesTitle: 'Magia Record Websites',
    websites: [
      { title: 'MAGIREADER', description: 'Magia Record CN/JP bilingual story reader' },
      { title: 'Call & Height Search', description: 'Magical girl form-of-address search and height comparison' },
      { title: 'MAGIUS 3D VIEWER', description: 'Magia Exedra 3D model and scene viewer' },
      { title: 'LIVE2D / ADV', description: 'Magia Record / Magia Exedra Live2D & battle sprite viewer with ADV playback' },
    ],
    subs: {
      home: {
        welcome: { label: 'Magia Record Sites', note: 'Web directory' },
        'magireco-private-server': { label: 'Magia Record CN Client', note: 'Official client ' },
        'universal-adv-reader': { label: 'Universal ADV Reader', note: 'Narcissu / KANA' },
        'exedra-group': { label: 'EXEDRA TW / JP', note: 'Clients & guides' },
        programs: { label: 'Comparison & Evidence', note: 'Reports' },
        'reporting-records': { label: 'Incident Records', note: 'Gallery / logs' },
        contact: { label: 'CONTACT', note: 'Links' },
      },
      exedra: {
        'exedra-downloads': { note: 'TW / JP / Tools', section: 'DOWNLOADS', tag: 'DL' },
        'tw-client-113': { note: 'Release notes', section: 'DOWNLOADS', tag: 'VER' },
        'tw-mumu': { note: 'Full guide (CN)', section: 'CN GUIDES', tag: 'CN' },
        'tw-phone': { note: 'Full guide (CN)', section: 'CN GUIDES', tag: 'CN' },
        'jp-android': { note: 'Full guide (CN)', section: 'CN GUIDES', tag: 'CN' },
        steam: { note: 'Install & network (CN)', section: 'CN GUIDES', tag: 'CN' },
        'tw-mumu-en': { note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
        'tw-phone-en': { note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
        integrity: { note: 'Hashes & verification', section: 'VERIFY & FAQ', tag: 'HASH' },
        troubleshoot: { note: 'Common issues', section: 'VERIFY & FAQ', tag: 'FAQ' },
      },
      pixiv: {
        android: { note: 'Tag co-occurrence client' },
        userscript: { note: 'One-click copy / script' },
        webapp: { note: 'Web terminal' },
        'pixiv-guide': { note: 'Full usage guide' },
      },
      netease: {
        'android-full': { note: 'Full APK' },
        windows: { note: 'Portable ZIP' },
        python: { note: 'ZIP / wheel' },
        'netease-verify': { note: 'Manifest / signature' },
        'netease-guide': { note: 'Full usage guide' },
      },
      about: {
        profile: { note: 'MadeInMagius' },
        'contact-about': { note: 'External links' },
      },
    },
  },
};

// Display languages for WORKS and site navigation.
export const WORKS_TEXT = {
  'zh-Hans': {
    deskName: '夜班书桌 · 多人文字跑团',
    deskSummary: '一位 GM，最多七位玩家。自由输入行动，让旁白里的雨声、灯光与停电在房间里发生。',
    deskPlay: '进入跑团室',
    deskEdit: '打开剧本编辑器',
    deskGuide: '创作与分享',
    deskRoomTip: '点「自由模式」开桌，朋友点「加入跑团」，逐人私下交换邀请和答复。所有人可同时输入、连续发言，只由真人回应，不加载剧本或判定指令。主持人需要私信和声光时再开 GM 台。按顺序行动请选「轮流跑团」。部分网络无法直连。',
    deskReconnectTip: '自由跑团断线后，GM 在「联机」点「重连 P2」等按钮，原玩家用同一标签页交换新连接码。断线时跳过该席，重连不会抢走当前回合。换人前先释放席位。',
    deskAuthorTip: '点「主持稿」编排旁白、声光和私发段；开桌前可按 P2–P8 视角试演。也可用「剧本编辑 → 中文速写」创作分支故事。在「设备与相册」换房间，点「环顾」转身，Esc 回桌。',
    deskShareTip: '主持稿 JSON 含私发和备注，只交给可信的 GM。「分享副本」仅含全体旁白与公共声光，先预览再分享。分支剧本的分享链接则包含全部分支。照片和团录留在本机。',
    language: '中文', languageLabel: '界面语言', title: '开发作品',
    fears: '溯源之惧 · 简中补丁', fearsSummary: '《溯源之惧》第一、二集分别提供简中补丁。请自备对应的 Steam 游戏，按集数和版本号下载。',
    fearsFolder: '退出游戏。将对应分集的补丁包完整解压到独立文件夹。第九版或 RC1 文件完整时可直接升级。',
    fearsDetails: '完整安装与手动覆盖教程',
    fearsApply: '双击「一键安装.exe」，程序会自动检测游戏目录、备份并校验。若找不到游戏，请手动选择含游戏 EXE 的根目录，或运行「手动安装.exe」。也可以把解压出的整个补丁文件夹放进游戏根目录，再运行其中的「一键安装.exe」。',
    fearsRemove: '退出游戏，运行补丁文件夹中的「卸载汉化.exe」，选择同一游戏目录以还原原版文件。',
    fearsPlay: '简体中文使用原 English 语言槽，第二集菜单中显示为「简体中文」。',
    fearsPlatform: '仅支持以上 Windows Steam 版本。请核对集数和版本号，版本不符时请勿安装。',
    preview: '预览版，尚未完成全流程测试。',
    expand: '展开', collapse: '收起', menu: '子菜单',
    snapshot: '粉丝快照', snapshotSummary: '保存 B 站粉丝名单，导入旧快照对比变化。',
    android: '伴侣应用', userscript: '浏览器脚本', console: '桌面临时运行', usage: '完整使用说明',
    patch: '中文补丁', patchSummary: '《Stories Untold》简体中文补丁，需自备 Steam 游戏本体。',
    download: '下载补丁', repository: 'GitHub 仓库', guide: '安装、卸载与支持版本',
    pending: '新版补丁正在测试，暂未开放下载。', privateRepo: 'GitHub 仓库尚未公开。',
    compatibility: '支持版本', platform: '仅适用于此 Windows Steam 版本。版本不符时，请勿安装。',
    install: '安装', restore: '卸载与还原', folder: '退出游戏，解压补丁包。',
    apply: '运行 Install.cmd，按提示选择对应游戏的根目录。安装完成后运行 Verify.cmd 校验。',
    play: '启动后自动加载简中，请在选项中开启字幕。中文终端内置像素字形，无需安装字体。保留原版英文文件和存档。',
    backup: '请保留游戏目录中的备份文件夹：',
    remove: '退出游戏，运行补丁包里的 Restore.cmd，选择同一游戏目录以还原原版文件。',
  },
  ja: {
    deskName: '夜番の机 · テキストセッション',
    deskSummary: 'GM 1人と最大7人で遊べるテキスト卓。語りに合わせて部屋の明かりや天気が変わります。',
    deskPlay: '卓を開く',
    deskEdit: 'エディターを開く',
    deskGuide: '作成と共有',
    deskRoomTip: '「自由会話」で開卓し、相手は「参加する」から招待と返信を個別に交換。台本・手番・自動返答なしで全員が話せます。個別の語りや演出は GM 卓から。順番が必要な場合は「手番制」。回線によっては接続できません。',
    deskReconnectTip: '自由卓で切断した場合、GM は「接続」で元の席を選び、元の参加者と同じタブで新しいコードを交換します。復帰しても今の手番は変わりません。交代時は席を解放してください。',
    deskAuthorTip: '進行台本に語り・音・光を配置し、開卓前に各席の視点で試演できます。分岐作品は脚本編集から。部屋を見回したら Esc で机に戻ります。',
    deskShareTip: '台本 JSON は個別送信とメモを含むため、信頼する GM のみに渡してください。台本の共有リンクは公開部分のみ。分岐作品のリンクには全ルートが含まれます。写真や卓の記録は端末内に残ります。',
    language: '日本語', languageLabel: '表示言語', title: '開発作品',
    fears: '簡体字中国語パッチ', fearsSummary: '第1話と第2話の簡体字中国語パッチは別々です。お持ちの Steam 版のエピソードとビルド番号に合うものを選んでください。',
    fearsFolder: 'ゲームを終了し、該当するエピソードのパッチを専用のフォルダーにすべて展開します。第9版または RC1 のファイルがすべて揃っていれば、そのまま更新できます。',
    fearsDetails: 'インストール・手動上書き手順',
    fearsApply: '「一键安装.exe」をダブルクリックすると、ゲームの場所を自動検出し、バックアップと検証を行います。見つからない場合はゲームの EXE があるルートフォルダーを指定するか、「手动安装.exe」を実行してください。展開したパッチのフォルダーを丸ごとゲームのルートフォルダーに入れてから、中の「一键安装.exe」を実行する方法もあります。',
    fearsRemove: 'ゲームを終了し、パッチのフォルダーにある「卸载汉化.exe」を実行します。同じゲームフォルダーを指定して元のファイルに戻します。',
    fearsPlay: 'English 枠を利用します。第2話の言語メニューでは「简体中文」と表示されます。',
    fearsPlatform: '上記の Windows 向け Steam 版専用です。対象のエピソードとビルド番号を確認し、異なる場合は適用しないでください。',
    preview: 'プレビュー版です。全編の動作確認は完了していません。',
    expand: '開く', collapse: '閉じる', menu: 'サブメニュー',
    snapshot: 'フォロワー記録', snapshotSummary: 'Bilibili のフォロワー一覧を保存し、以前の記録と比較できます。',
    android: 'Android アプリ', userscript: 'ブラウザ用スクリプト', console: 'PC で一時実行', usage: '使い方ガイド',
    patch: '簡体字中国語パッチ', patchSummary: '『Stories Untold』を簡体字中国語で遊ぶためのパッチです。Steam 版のゲーム本体が必要です。',
    download: 'パッチをダウンロード', repository: 'GitHub リポジトリ', guide: '導入・削除・対応バージョン',
    pending: '新版のパッチはテスト中です。ダウンロードはまだできません。', privateRepo: 'GitHub リポジトリはまだ公開されていません。',
    compatibility: '対応バージョン', platform: 'この Windows 向け Steam 版専用です。他のバージョンには適用しないでください。',
    install: 'インストール', restore: 'アンインストール・復元', folder: 'ゲームを終了し、パッチを展開します。',
    apply: 'Install.cmd を実行し、対象のゲームのルートフォルダーを選択します。インストール後、Verify.cmd で結果を確認します。',
    play: '起動時に簡体字中国語が自動で適用されます。字幕をオンにしてください。端末用フォントは同梱。元の英語ファイルとセーブデータは残ります。',
    backup: 'ゲームフォルダー内の次のバックアップは削除しないでください：',
    remove: 'ゲームを終了し、パッチに付属の Restore.cmd を実行します。同じゲームフォルダーを指定して元のファイルに戻します。',
  },
  en: {
    deskName: 'Nightdesk · Text roleplay',
    deskSummary: 'One GM, up to seven players. Describe your actions freely as the room reacts to the narration.',
    deskPlay: 'Open the table',
    deskEdit: 'Open the editor',
    deskGuide: 'Write and share',
    deskRoomTip: 'Choose Free chat, then invite each player privately. Friends choose Join a table. Everyone can speak at any time. Only people reply: no script, keyword check or bot. Use the GM desk for private narration and effects, or choose Take turns for structured play. Some networks block direct connections.',
    deskReconnectTip: 'At a free table, the GM can choose Reconnect for a held seat. Exchange fresh codes in the original player tab. Returning does not take the current turn. Release the seat before inviting a replacement.',
    deskAuthorTip: 'Prepare private lines, lights and sound in GM script. Rehearse from each seat before hosting. Use Write for branching stories, Rig for rooms and Esc to return from Look around.',
    deskShareTip: 'Full GM JSON includes private lines and notes. The public copy contains only group text and group cues. Story links include every branch. Photos and session logs stay local.',
    language: 'English', languageLabel: 'Display language', title: 'Development projects',
    fears: 'Simplified Chinese patch', fearsSummary: 'Episodes 1 and 2 have separate Simplified Chinese patches. Choose the one that matches the episode and build of your Steam game.',
    fearsFolder: 'Close the game. Extract the entire patch for your episode into a separate folder. You can upgrade directly from Preview 9 or RC1 if all files are intact.',
    fearsDetails: 'Full installation and manual replacement guide',
    fearsApply: 'Double-click 一键安装.exe to detect the game folder, back up files and verify the installation. If detection fails, select the root folder containing the game EXE or run 手动安装.exe. You can also move the entire extracted patch folder into the game root and run 一键安装.exe inside the patch folder.',
    fearsRemove: 'Close the game, run 卸载汉化.exe from the patch folder and select the same game folder to restore the original files.',
    fearsPlay: 'The patch uses the English slot. In Episode 2 the menu calls it “简体中文” (Simplified Chinese).',
    fearsPlatform: 'Only these Windows Steam builds are supported. Check the episode and build number before installing.',
    preview: 'Preview release. A full playthrough has not yet been verified.',
    expand: 'Expand', collapse: 'Collapse', menu: 'submenu',
    snapshot: 'Follower Snapshot', snapshotSummary: 'Save your Bilibili follower list and compare it with an earlier snapshot.',
    android: 'Companion app', userscript: 'Browser script', console: 'Run once on desktop', usage: 'Full usage guide',
    patch: 'Simplified Chinese patch', patchSummary: 'Play Stories Untold in Simplified Chinese. Requires your own Steam copy of the game.',
    download: 'Download patch', repository: 'GitHub repository', guide: 'Install, remove & check compatibility',
    pending: 'The new patch is in testing. No download is available yet.', privateRepo: 'The GitHub repository is not public yet.',
    compatibility: 'Supported version', platform: 'For this Windows Steam build only. Do not install on a different build.',
    install: 'Install', restore: 'Uninstall and restore', folder: 'Close the game and extract the patch.',
    apply: 'Run Install.cmd and select the matching game’s root folder when prompted. Then run Verify.cmd to check the installation.',
    play: 'Simplified Chinese loads automatically. Enable subtitles in Options. The terminal pixel font is bundled. Your original English files and saves are preserved.',
    backup: 'Keep this backup folder in the game directory:',
    remove: 'Close the game, run Restore.cmd from the patch package and select the same game folder to restore the original files.',
  },
};

// Keep leaf IDs unique within WORKS: they are the public #works/<id> routes.
export function makeWorksProgram(locale = 'zh-Hans') {
  if (!Object.prototype.hasOwnProperty.call(WORKS_TEXT, locale)) locale = 'zh-Hans';
  const t = WORKS_TEXT[locale];
  return {
    locale, text: t, overview: true,
    subs: [
      {
        id: 'bilibili-group', group: 'bilibili', label: t.snapshot, note: 'BILIBILI',
        summary: t.snapshotSummary,
        children: [
          { id: 'android', label: 'ANDROID APK', note: t.android },
          { id: 'userscript', label: 'USERSCRIPT', note: t.userscript },
          { id: 'console', label: 'F12 CONSOLE', note: t.console },
          { id: 'bili-guide', label: 'USAGE', note: t.usage },
        ],
      },
      {
        id: 'stories-untold-group', group: 'stories-untold', label: 'STORIES UNTOLD', note: t.patch,
        summary: t.patchSummary,
        children: [
          { id: 'stories-untold', label: 'DOWNLOAD', note: t.download },
          { id: 'stories-untold-github', label: 'GITHUB', note: t.repository },
          { id: 'stories-untold-guide', label: 'GUIDE', note: t.guide },
        ],
      },
      {
        id: 'fears-to-fathom-group', group: 'fears-to-fathom', label: 'FEARS TO FATHOM', note: t.fears,
        summary: t.fearsSummary,
        children: [
          { id: 'fears-to-fathom', label: 'DOWNLOAD', note: t.download },
          { id: 'fears-to-fathom-github', label: 'GITHUB', note: t.repository },
          { id: 'fears-to-fathom-guide', label: 'GUIDE', note: t.guide },
        ],
      },
      {
        id: 'nightdesk-group', group: 'nightdesk', label: 'MAGIUS NIGHTDESK', note: t.deskName,
        summary: t.deskSummary,
        children: [
          { id: 'nightdesk', label: 'PLAY', note: t.deskPlay },
          { id: 'nightdesk-edit', label: 'WRITE', note: t.deskEdit },
          { id: 'nightdesk-guide', label: 'GUIDE', note: t.deskGuide },
        ],
      },
    ],
  };
}
