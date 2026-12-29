import { SUPPORT_CONFIG } from './config.js';

const COPY = {
  'zh-CN': {
    pageTitle: '支持与软件许可中心 | MADE IN MAGIUS',
    backHome: '返回主站',
    langLabel: '语言',
    kicker: 'MADE IN MAGIUS · 官方统一赞助与授权中枢',
    heroTitle: '支持独立开发与获取软件永久授权',
    heroLead: '本页面为 HiiragiNemu（MADE IN MAGIUS）全部桌面工具、Android 应用与网页项目的永久统一入口。采用地区购买力平价定价（PPP），支持中国大陆微信/支付宝与全球国际卡/Apple Pay。',
    appContextPrefix: '当前来源应用：',
    railsHeading: '选择支付与赞助通道',
    cnBadge: '中国大陆推荐',
    cnTitle: '爱发电（微信支付 / 支付宝）',
    cnDesc: '适合中国大陆用户：支持微信支付与支付宝，秒级到账，可选择任意金额请作者喝杯咖啡或获取国区平价软件买断方案。',
    cnBullets: ['微信支付 / 支付宝直付，无需外币卡', '国区专属平价买断定价（PPP）', '无订阅捆绑，无弹窗骚扰'],
    cnBtn: '前往爱发电支持（微信 / 支付宝）↗',
    globalBadge: '全球海外推荐',
    globalTitle: '国际结算（Visa / Mastercard / Apple Pay）',
    globalDesc: '由 Creem.io（Merchant of Record）安全处理全球银行卡、Apple Pay、Google Pay 与全球税务（VAT/GST），购买后即时发放激活密钥与发票。',
    globalBullets: ['支持 Visa / Mastercard / Apple Pay / Google Pay', '自动处理海外增值税发票与 14 天退款保障', '一次性买断授权，持续免费小版本更新'],
    globalBtnReady: '前往全球收银台（Creem.io）↗',
    globalBtnPending: '全球结算（Creem.io）正在接入审核中',
    catalogHeading: '核心软件产品与透明定价（一次性买断 · 地区平价）',
    oneTime: '一次性买断',
    buyGlobal: '海外购 / 赞助',
    buyCn: '国区爱发电',
    soonLabel: '即将上线',
    footerCopy: '© 2026 HiiragiNemu (MADE IN MAGIUS) · 零广告 · 零遥测',
    supportEmailLabel: '客服与授权支持邮箱：',
    supportFallback: '技术与授权支持：GitHub Issues / 爱发电私信',
    terms: '服务条款 (Terms)',
    privacy: '隐私政策 (Privacy)',
    refund: '退款政策 (Refunds)',
    langChanged: '页面语言已切换为简体中文',
  },
  'zh-TW': {
    pageTitle: '贊助與軟體授權中心 | MADE IN MAGIUS',
    backHome: '返回主站',
    langLabel: '語言',
    kicker: 'MADE IN MAGIUS · 官方統一贊助與授權中心',
    heroTitle: '支持獨立開發與取得軟體永久授權',
    heroLead: '本頁為 HiiragiNemu（MADE IN MAGIUS）全部桌面工具、Android 應用與網頁專案的永久統一入口，支援全球信用卡 / Apple Pay 與愛發電。',
    appContextPrefix: '目前來源應用：',
    railsHeading: '選擇支付與贊助管道',
    cnBadge: '中國大陸管道',
    cnTitle: '愛發電（微信支付 / 支付寶）',
    cnDesc: '支援微信支付與支付寶，即時送達，適合贊助開發或取得區域優惠買斷方案。',
    cnBullets: ['微信支付 / 支付寶直接付款', '一次性買斷，無訂閱綁定', '零廣告、零彈窗干擾'],
    cnBtn: '前往愛發電贊助 ↗',
    globalBadge: '海外推薦',
    globalTitle: '國際結帳（Visa / Mastercard / Apple Pay）',
    globalDesc: '透過 Creem.io 安全處理全球信用卡、Apple Pay 與稅務發票，付款後立即發放授權序號。',
    globalBullets: ['支援 Visa / Mastercard / Apple Pay / Google Pay', '自動開立電子發票與 14 天退款保證', '一次性終身授權'],
    globalBtnReady: '前往全球結帳頁（Creem.io）↗',
    globalBtnPending: '全球結帳（Creem.io）審核接入中',
    catalogHeading: '核心軟體作品與透明定價',
    oneTime: '一次性買斷',
    buyGlobal: '海外購買 / 贊助',
    buyCn: '愛發電支持',
    soonLabel: '即將開放',
    footerCopy: '© 2026 HiiragiNemu (MADE IN MAGIUS)',
    supportEmailLabel: '客服與授權信箱：',
    supportFallback: '支援管道：GitHub Issues',
    terms: '服務條款',
    privacy: '隱私政策',
    refund: '退款政策',
    langChanged: '頁面語言已切換為繁體中文',
  },
  en: {
    pageTitle: 'Support & Software Licenses | MADE IN MAGIUS',
    backHome: 'Back to Hub',
    langLabel: 'Language',
    kicker: 'MADE IN MAGIUS · Official Support & Licensing Hub',
    heroTitle: 'Support Indie Tools & Get Lifetime Licenses',
    heroLead: 'One permanent hub for all desktop utilities, Android apps, and web tools built by HiiragiNemu (MADE IN MAGIUS). Fair one-time lifetime licenses with zero subscriptions, zero telemetry, and Regional PPP pricing.',
    appContextPrefix: 'Opened from app:',
    railsHeading: 'Choose Your Payment / Sponsorship Method',
    cnBadge: 'China Mainland',
    cnTitle: 'Afdian (WeChat Pay / Alipay)',
    cnDesc: 'Fast domestic payment option for Mainland China supporters using WeChat Pay or Alipay.',
    cnBullets: ['Direct WeChat Pay & Alipay checkout', 'Regional PPP pricing in CNY', 'No recurring lock-in'],
    cnBtn: 'Support on Afdian (WeChat / Alipay) ↗',
    globalBadge: 'Global Recommended',
    globalTitle: 'Global Checkout (Visa / Mastercard / Apple Pay)',
    globalDesc: 'Processed securely by Creem.io (Merchant of Record) with global cards, Apple Pay, Google Pay, automatic VAT/GST handling, and instant license key delivery.',
    globalBullets: ['Visa / Mastercard / Apple Pay / Google Pay', 'Automated receipts & 14-day refund guarantee', 'One-time lifetime license, no subscriptions'],
    globalBtnReady: 'Open Global Checkout (Creem.io) ↗',
    globalBtnPending: 'Global Checkout (Creem.io) Onboarding in Progress',
    catalogHeading: 'Software Catalog & Transparent One-Time Pricing',
    oneTime: 'One-time lifetime',
    buyGlobal: 'Global Checkout',
    buyCn: 'Afdian (CNY)',
    soonLabel: 'Coming Soon',
    footerCopy: '© 2026 HiiragiNemu (MADE IN MAGIUS) · Zero Ads · Zero Telemetry',
    supportEmailLabel: 'Support & licensing email:',
    supportFallback: 'Support: GitHub Issues',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    refund: 'Refund Policy',
    langChanged: 'Language switched to English',
  },
  ja: {
    pageTitle: 'サポート＆ライセンスセンター | MADE IN MAGIUS',
    backHome: 'ホームへ戻る',
    langLabel: '言語',
    kicker: 'MADE IN MAGIUS · 公式サポート＆ライセンス窓口',
    heroTitle: '個人開発の支援と買い切りライセンス',
    heroLead: 'HiiragiNemu（MADE IN MAGIUS）が開発する Windows ツール・Android アプリの公式サポート＆ライセンス案内ページです。サブスク不要の買い切りモデルで提供します。',
    appContextPrefix: '参照元アプリ：',
    railsHeading: 'お支払い・ご支援方法を選択',
    cnBadge: '中国本土向け',
    cnTitle: 'Afdian（WeChat Pay / Alipay）',
    cnDesc: '中国本土向けの WeChat Pay / Alipay 決済に対応しています。',
    cnBullets: ['WeChat Pay / Alipay 即時決済', '買い切り・広告なし'],
    cnBtn: 'Afdian で支援する ↗',
    globalBadge: '海外・日本おすすめ',
    globalTitle: 'グローバル決済（カード / Apple Pay / Google Pay）',
    globalDesc: 'Creem.io（Merchant of Record）経由でクレジットカード・Apple Pay・Google Pay に安全対応。購入後すぐにライセンスキーを発行します。',
    globalBullets: ['Visa / Mastercard / Apple Pay / Google Pay 対応', '自動領収書・14日間返金保証', '買い切りライセンス（月額課金なし）'],
    globalBtnReady: 'グローバル決済へ（Creem.io）↗',
    globalBtnPending: 'Creem.io 決済審査・接続準備中',
    catalogHeading: '主要ソフトウェアと明確な買い切り価格',
    oneTime: '買い切り',
    buyGlobal: '海外決済',
    buyCn: 'Afdian',
    soonLabel: '準備中',
    footerCopy: '© 2026 HiiragiNemu (MADE IN MAGIUS) · 広告なし・追跡なし',
    supportEmailLabel: 'サポート連絡先：',
    supportFallback: 'サポート：GitHub Issues',
    terms: '利用規約',
    privacy: 'プライバシーポリシー',
    refund: '返金ポリシー',
    langChanged: '表示言語を日本語に切り替えました',
  },
};

function detectLanguage() {
  const params = new URLSearchParams(window.location.search);
  const q = (params.get('lang') || '').trim();
  if (q && COPY[q]) return q;
  if (q.toLowerCase().startsWith('zh-tw') || q.toLowerCase().startsWith('zh-hk')) return 'zh-TW';
  if (q.toLowerCase().startsWith('zh')) return 'zh-CN';
  if (q.toLowerCase().startsWith('ja')) return 'ja';
  if (q.toLowerCase().startsWith('en')) return 'en';

  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('zh-tw') || nav.startsWith('zh-hk') || nav.startsWith('zh-hant')) return 'zh-TW';
  if (nav.startsWith('zh')) return 'zh-CN';
  if (nav.startsWith('ja')) return 'ja';
  return 'en';
}

function getAppParam() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('app') || '').trim().toLowerCase();
  return SUPPORT_CONFIG.products[raw] ? raw : '';
}

function createEl(tag, attrs, text) {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null) continue;
      el.setAttribute(k, v);
    }
  }
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildRailCard({ badgeText, badgeClass, title, desc, bullets, btnText, href, btnClass, highlighted }) {
  const article = createEl('article', { class: highlighted ? 'card is-highlighted' : 'card' });
  const header = createEl('header');
  header.appendChild(createEl('h3', null, title));
  header.appendChild(createEl('span', { class: `badge ${badgeClass}` }, badgeText));
  article.appendChild(header);

  const body = createEl('div');
  body.appendChild(createEl('p', null, desc));
  const ul = createEl('ul');
  for (const item of bullets) ul.appendChild(createEl('li', null, item));
  body.appendChild(ul);
  article.appendChild(body);

  const footer = createEl('footer');
  if (href) {
    footer.appendChild(createEl('a', {
      class: `btn ${btnClass}`,
      href,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, btnText));
  } else {
    const btn = createEl('button', {
      type: 'button',
      class: `btn ${btnClass}`,
      'aria-disabled': 'true',
    }, btnText);
    btn.addEventListener('click', (e) => e.preventDefault());
    footer.appendChild(btn);
  }
  article.appendChild(footer);
  return article;
}

function render(lang, announce) {
  const t = COPY[lang] || COPY.en;
  const activeAppKey = getAppParam();
  const activeProduct = activeAppKey ? SUPPORT_CONFIG.products[activeAppKey] : null;

  document.documentElement.lang = lang;
  document.title = t.pageTitle;

  document.getElementById('nav-home').textContent = t.backHome;
  document.getElementById('lang-label').textContent = t.langLabel;
  document.getElementById('lang-select').value = lang;
  document.getElementById('hero-kicker').textContent = t.kicker;
  document.getElementById('hero-title').textContent = t.heroTitle;
  document.getElementById('hero-lead').textContent = t.heroLead;
  document.getElementById('rails-heading').textContent = t.railsHeading;
  document.getElementById('catalog-heading').textContent = t.catalogHeading;

  const ctxBox = document.getElementById('app-context');
  if (activeProduct) {
    ctxBox.hidden = false;
    ctxBox.textContent = `${t.appContextPrefix} ${activeProduct.name} — ${activeProduct.desc[lang] || activeProduct.desc.en}`;
  } else {
    ctxBox.hidden = true;
  }

  // Regional prioritization: put Mainland China card first for zh-CN, Global Creem card first for others
  const rails = document.getElementById('rails-grid');
  rails.replaceChildren();

  const globalUrl = (activeProduct && activeProduct.creemUrl) || SUPPORT_CONFIG.creemTipUrl;
  const cnUrl = (activeProduct && activeProduct.afdianUrl) || SUPPORT_CONFIG.afdianUrl;

  const cnCard = buildRailCard({
    badgeText: t.cnBadge,
    badgeClass: 'badge-cn',
    title: t.cnTitle,
    desc: t.cnDesc,
    bullets: t.cnBullets,
    btnText: t.cnBtn,
    href: cnUrl,
    btnClass: 'btn-primary',
    highlighted: lang === 'zh-CN',
  });

  const globalCard = buildRailCard({
    badgeText: t.globalBadge,
    badgeClass: 'badge-global',
    title: t.globalTitle,
    desc: t.globalDesc,
    bullets: t.globalBullets,
    btnText: globalUrl ? t.globalBtnReady : t.globalBtnPending,
    href: globalUrl,
    btnClass: 'btn-purple',
    highlighted: lang !== 'zh-CN',
  });

  if (lang === 'zh-CN') {
    rails.append(cnCard, globalCard);
  } else {
    rails.append(globalCard, cnCard);
  }

  // Product catalog
  const catalog = document.getElementById('catalog-grid');
  catalog.replaceChildren();

  for (const [key, prod] of Object.entries(SUPPORT_CONFIG.products)) {
    const card = createEl('article', {
      class: key === activeAppKey ? 'card is-highlighted' : 'card',
      id: `product-${key}`,
    });
    const header = createEl('header');
    header.appendChild(createEl('h3', null, prod.name));
    header.appendChild(createEl('span', { class: 'badge' }, t.oneTime));
    card.appendChild(header);

    const content = createEl('div');
    const priceRow = createEl('div', { class: 'price-row' });
    const mainPrice = lang === 'zh-CN' ? prod.priceCn : prod.priceGlobal;
    const altPrice = lang === 'zh-CN' ? `(${prod.priceGlobal})` : `(${prod.priceCn} CN)`;
    priceRow.appendChild(createEl('span', { class: 'price-main' }, mainPrice));
    priceRow.appendChild(createEl('span', { class: 'price-sub' }, altPrice));
    content.appendChild(priceRow);
    content.appendChild(createEl('p', null, prod.desc[lang] || prod.desc.en));
    card.appendChild(content);

    const footer = createEl('footer');
    if (prod.creemUrl) {
      footer.appendChild(createEl('a', {
        class: 'btn btn-purple',
        href: prod.creemUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, `${t.buyGlobal} · ${prod.name} ↗`));
    }
    footer.appendChild(createEl('a', {
      class: prod.creemUrl ? 'btn btn-secondary' : 'btn btn-primary',
      href: prod.afdianUrl || SUPPORT_CONFIG.afdianUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, `${t.buyCn} · ${prod.name} ↗`));
    card.appendChild(footer);
    catalog.appendChild(card);
  }

  // Footer + mandatory compliance links
  document.getElementById('footer-copy').textContent = t.footerCopy;
  document.getElementById('link-terms').textContent = t.terms;
  document.getElementById('link-privacy').textContent = t.privacy;
  document.getElementById('link-refund').textContent = t.refund;

  const emailEl = document.getElementById('support-contact');
  emailEl.replaceChildren();
  if (SUPPORT_CONFIG.supportEmail) {
    emailEl.append(document.createTextNode(t.supportEmailLabel + ' '));
    emailEl.appendChild(createEl('a', { href: `mailto:${SUPPORT_CONFIG.supportEmail}` }, SUPPORT_CONFIG.supportEmail));
  } else {
    emailEl.appendChild(createEl('a', {
      href: SUPPORT_CONFIG.githubUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, t.supportFallback + ' ↗'));
  }

  if (announce) {
    document.getElementById('live-status').textContent = t.langChanged;
  }
}

const initialLang = detectLanguage();
render(initialLang, false);

document.getElementById('lang-select').addEventListener('change', (e) => {
  render(e.target.value, true);
});
