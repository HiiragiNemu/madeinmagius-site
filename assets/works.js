// Set each URL only after its public destination has been verified. A public
// repository does not imply a release. Never infer a download from "latest".
export const STORIES_UNTOLD_RELEASE = {
  steamBuild: '2177499',
  repositoryUrl: '',
  downloadUrl: '',
};

export const FEARS_RELEASE = {
  repositoryUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh',
  preview: true,
  version: '0.1.0-preview.10-rc.1',
  downloadUrl: 'https://github.com/HiiragiNemu/fears-to-fathom-zh/releases/download/v0.1.0-preview.10-rc.1/Fears-to-Fathom-zh-CN-0.1.0-preview.10-rc.1.zip',
  sha256: '4285754f4f0e6dfe8e2ff3bb9b51ef93b3c2a757fa20a39860198ca29694b0a6',
};

// These are display languages for WORKS, not additional game translations.
export const WORKS_TEXT = {
  'zh-Hans': {
    deskName: '夜班书桌 · 文字游戏',
    deskSummary: '在复古小电视上玩中文文字冒险，也可以写自己的故事。',
    deskPlay: '进入放映室',
    deskEdit: '打开剧本编辑器',
    deskGuide: '创作与分享',
    deskRoomTip: '试试「拆信」。点磁带读带，点墙上电话联机。房主可参与回合，也可只当导演，向指定玩家或全体发送声光事件。电视大旋钮调字号，左下换字体，右下换荧光色。设备与相册可换天气、机型、杯身和照片。',
    deskAuthorTip: '点「中文速写」，用【段落名】分场，写「> 推门、开门 → 门外」连接分支。添加「效果：台灯闪烁」后，点「直接试玩」。只写中文即可。',
    deskShareTip: '可导入中文 TXT 或剧本 JSON。下载 JSON 保存完整作品。分享链接包含所有剧情和结局，相框照片只存在本机。双人或多人回合制需手动交换连接信息。',
    language: '中文', languageLabel: '开发作品显示语言', title: '开发作品',
    fears: '溯源之惧 · 简中补丁', fearsSummary: '《溯源之惧》第一、二集通用简中补丁，需自备相应 Steam 游戏。', fearsPlay: '简体中文使用原 English 语言槽，第二集菜单中显示为「简体中文」。',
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
    deskName: '夜番の机 · 文字ゲーム',
    deskSummary: 'レトロなテレビでテキストアドベンチャーを遊び、自分の物語も作れます。',
    deskPlay: '上映室を開く',
    deskEdit: 'エディターを開く',
    deskGuide: '作成と共有',
    deskRoomTip: '「手紙を開ける」で開始。テープで読込、壁の電話で通信。ホストは演出専任も選べ、個別または全員に演出を送れます。つまみで文字サイズ、書体、発光色を調整。天気や写真、カップの絵柄も変更できます。',
    deskAuthorTip: '中国語のテキスト原稿から分岐や演出を作成できます。ほかの言語の翻訳は任意です。',
    deskShareTip: 'TXT または JSON を読み込み、JSON で作品を保存。共有リンクには全分岐が含まれます。写真はこの端末にのみ保存されます。',
    language: '日本語', languageLabel: '開発作品の表示言語', title: '開発作品',
    fears: '簡体字中国語パッチ', fearsSummary: '第1・2話共通の簡体字中国語パッチです。対応する Steam 版が必要です。', fearsPlay: 'English 枠を利用します。第2話の言語メニューでは「简体中文」と表示されます。',
    fearsPlatform: '上記の Windows 向け Steam 版専用です。対象のエピソードとビルド番号を確認し、異なる場合は適用しないでください。',
    preview: 'プレビュー版です。全編の動作確認は完了していません。',
    expand: '開く', collapse: '閉じる', menu: 'サブメニュー',
    snapshot: 'フォロワー記録', snapshotSummary: 'Bilibili のフォロワー一覧を保存し、以前の記録と比較できます。',
    android: 'Android アプリ', userscript: 'ブラウザ用スクリプト', console: 'PC で一時実行', usage: '使い方（中国語）',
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
    deskName: 'Nightdesk · Interactive fiction',
    deskSummary: 'Play a text adventure on a vintage TV or write your own.',
    deskPlay: 'Enter the room',
    deskEdit: 'Open the editor',
    deskGuide: 'Write and share',
    deskRoomTip: 'Try “open letter”. Click the cassette to load or the wall phone to connect. Hosts can play or direct, sending cues to one or all guests. Turn the dials for text size, typeface and phosphor. Change weather, photos and mug artwork under Rig.',
    deskAuthorTip: 'Build branches and trigger light or sound cues. Chinese is the default. Translations are optional.',
    deskShareTip: 'Import a Chinese TXT manuscript or story JSON. Download JSON for a complete copy. Shared links include all endings. Photos stay on your device.',
    language: 'English', languageLabel: 'Works display language', title: 'Development projects',
    fears: 'Simplified Chinese patch', fearsSummary: 'One Simplified Chinese patch for Episodes 1 and 2. Requires the matching Steam game.', fearsPlay: 'The patch uses the English slot. In Episode 2 the menu calls it “简体中文” (Simplified Chinese).',
    fearsPlatform: 'Only these Windows Steam builds are supported. Check the episode and build number before installing.',
    preview: 'Preview release. A full playthrough has not yet been verified.',
    expand: 'Expand', collapse: 'Collapse', menu: 'submenu',
    snapshot: 'Follower Snapshot', snapshotSummary: 'Save your Bilibili follower list and compare it with an earlier snapshot.',
    android: 'Companion app', userscript: 'Browser script', console: 'Run once on desktop', usage: 'Guide in Chinese',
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
