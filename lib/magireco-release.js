const METADATA_ROOT = 'https://magireco-personal-release.pages.dev/';
const REPO_API = 'https://api.github.com/repos/HiiragiNemu/ProgettoMagius-1';
const RELEASE_ROOT = 'https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/';
// One product, one release line. Upstream aliases may carry the same APK, but
// the website selects only current; the fixed 1.1.11 bridge is not a fallback.
const METADATA_NAME = 'magireco-current-legacy-client.version.json';
// Pre-135 keeps GitHub latest canonical. Signed135 may use relay current alone
// for old client URL allowlists; the website still pins the fixed135 asset ID.
const APK_NAME = 'magireco-latest-legacy-client.apk';
const APK_135_NAME = 'magireco-legacy-client-1.3.5.apk';
const APK_136_NAME = 'magireco-legacy-client-1.3.6.apk';
const APK_137_NAME = 'magireco-legacy-client-1.3.7.apk';
const APK_138_NAME = 'magireco-legacy-client-1.3.8.apk';
const RELAY_CURRENT_APK_URL = METADATA_ROOT + 'magireco-current-legacy-client.apk';

// Public update key pinned by the existing APK; no private key or runtime override.
const UPDATE_KEY = { kty:'RSA', e:'AQAB', n:"zeaF1ZAWqvujjt3Jl_3PZPaGmU7iADdYqT-W425LNbqTcbprtcMC792qFCo-1VngMKr4wtSNPQI7kZSht6pW500okFfytoyqQ6wkx5MuAkoyUeCI4PjbRRbG2anvYyxJXi5hpDy5gtUeO_kseKm7ZOMAmBzBeE7oIogNEXWPHDfCU6G0UbN9GMqKrcvdJ6yibGWTBYlpPp2E8qhcdnR9SmGgbQvZ_g_XRnWoe8-wF0bKsBrtug-WGIY3oPuEly1pcsCnw_iExEltM51C6gWnUvrYWqGEykC-qAbLHAxHOzXbrd3glm96d6qhioKMSmxUZGvAod2OsCK-BCBcIBHo_v7F1U0vBoslmx497uD1byPVgD8cB-ETLzj29CMg5EivSR0ISXBLuN9FdvHXqmLr-6q4pa0fmQXDuRGQ1RdG2DUyvw6Xt8VO68WH6ysjaDvjAvLzFk96-yjj4FfjW_VKXB9a8NsvllD6SGg-Cu-AweeajaNHqD22cCEAd2PglB6X" };
const DISCOVERY_MIGRATION = {
  "schema": 2,
  "mode": "true-1.2-single-apk",
  "from": {
    "version": "1.3.4",
    "version_code": 1713000858,
    "size": 462325970,
    "sha256": "e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9",
    "source_commit": "4a1d01f4599927a889a015dc217f79e7fb0c75d8"
  },
  "to_line": "1.2",
  "minimum_version": "1.2.7",
  "minimum_code": 1713000869,
  "old_1_3_manual_install_once": false,
  "legacy_discovery": {
    "version": "1.3.127",
    "display_version": "1.2.7"
  }
};

// Bind only after the producer freezes the officially signed APK/GPL/migration identity.
// No environment, request or downloaded-metadata override is accepted.
const RELEASE_128_CONTRACT = {"version":"1.3.128","display_version":"1.2.8","version_code":1713000880,"sha256":"6c9a3041cd1e51a40c1d154bd41680378608f5163e13e337bbd1a406e70b313a","size":463101260,"source_commit":"7df8930fe6bcb1d0f9aee0ecd22a761e98f675b6","corresponding_source":{"asset":"magireco-legacy-client-1.2.8-corresponding-source.zip","sha256":"4ea61ccfd67edb50551f31b956b31cd55a6e51b93e34b5ebea29b54106c7269e","size":126460466},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.2.8","to_line":"1.2","legacy_discovery":{"display_version":"1.2.8","version":"1.3.128"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000880},"release_notes":["实际安装版本：1.2.8；1.3.128仅为旧版检查更新的兼容发现序号。同签名覆盖更新保留档案与资源标记，已完整安装的固定资源无需重新下载。","优化结算504相关超时预算与重复回执处理，减少重复整档读取和序列化。","修复切换属性分页选择关卡NPC助战时的409，并兼容已完成新手流程但遗失旧标记的档案。","修复属性强化材料名称与消耗数量的配对，保留材料不足、扣除及重复操作校验。","修复全解锁档的记忆结晶库存显示与容量同步，普通档不增发库存。","修复无限购商品购买后的累计购买数、库存与持有数刷新，保留限购及跨月重置规则。","将已选卡图和行动盘外观传递到原生战斗，保留角色实际星级、等级与战斗数值。","支持按档案选择活动类型与期次，补入35期登录剧情及2036心魔战和商店。"]};

// Preparation only: bind the final officially signed 1.2.9 identity before publishing.
const RELEASE_129_CONTRACT = {"version":"1.3.129","display_version":"1.2.9","version_code":1713000881,"sha256":"a64d904c87ddcdf3650671d1f45e860fd259cd185322e9243ae5543f77bce00d","size":482962666,"source_commit":"2a6cac8e1f5d2beffe85139989e698ca523483c6","corresponding_source":{"asset":"magireco-legacy-client-1.2.9-corresponding-source.zip","sha256":"fb99a29d4463c13a4b26ff2d87bcd3a5b86ba7cdc614d6acb457c77c41844cef","size":199209905},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.2.9","to_line":"1.2","legacy_discovery":{"display_version":"1.2.9","version":"1.3.129"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000881},"release_notes":["实际安装版本：1.2.9；1.3.129仅为旧版检查更新的兼容发现序号。覆盖安装保留存档与已安装资源，无需卸载。","修复升级、材料兑换、编队保存及巡逻等操作因执行时间限制而出现的504，保留已完成操作的重试回执，避免重复扣除。","降低全解锁档和图鉴魔法少女页面的响应内存峰值，保留完整角色与库存数据。","减少页面切换、编队和战斗入口的重复计算，不缩短请求超时。","修复部分活动战斗消耗魔法石复活时的409，兼容更新前未结束的战斗，重试不重复扣石。","修复全解锁档部分章节与关卡完成标记不一致导致的409，保留首通奖励状态。","修复商店限购数量跨期刷新和记忆结晶编队保存后的显示。","修复角色个人介绍中的换行控制符显示，保留现有中文文本。"]};

// Bind the final signed 1.3.0 identity before enabling this discovery version.
const RELEASE_130_CONTRACT = {"version":"1.3.130","display_version":"1.3.0","version_code":1713000882,"sha256":"5b93620c0fcde2ecde5e90c594496a93622a17667b974a25c85660fae0238c83","size":503684194,"source_commit":"5048f5373821780daba95ee5049fc4856b5a1aa8","corresponding_source":{"asset":"magireco-legacy-client-1.3.0-corresponding-source.zip","sha256":"f3f47aca644712eb213111e0a5de80c57c1e6bd8a90d5b98674ed6bac4499cbc","size":607116260},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.0","to_line":"1.2","legacy_discovery":{"display_version":"1.3.0","version":"1.3.130"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000882},"release_notes":["实际安装版本：1.3.0；1.3.130为兼容旧版检查更新的发现序号。覆盖安装保留存档和已安装资源，无需卸载。","修复部分档案容量过大时战斗、巡逻和普通扭蛋请求失败的问题，以及未完成普通战斗期间保存后续编队时的请求冲突；保留费用和重复提交校验。","修复未完成战斗恢复时的数据衔接，保留已扣费用和关卡进度。","调整部分活动在战斗期与兑换期的入口衔接，保留原有开放时间和战斗限制。","补充部分塔型活动关卡的固定助战配置。"]};

// Local preparation only: bind the final officially signed APK/source identity before deployment.
const RELEASE_131_CONTRACT = {"version":"1.3.131","display_version":"1.3.1","version_code":1713000883,"sha256":"74c41cfd33d6250addbb73e55fee98eae43cf3f39591cfde2d055b4790c40cba","size":504003682,"source_commit":"b53edacccb5789a02efd7ea7c5dbd49f1337bdf7","corresponding_source":{"asset":"magireco-legacy-client-1.3.1-corresponding-source.zip","sha256":"dcc43a2e381e0ba599942819cd5bb423f9ce5ed8c6f26efe8811b959e7da47cc","size":610958166},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.1","to_line":"1.2","legacy_discovery":{"display_version":"1.3.1","version":"1.3.131"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000883},"release_notes":["实际安装版本：1.3.1；1.3.131为兼容旧客户端的更新发现序号。覆盖安装保留存档与已安装资源，无需卸载。","镜层与心魔入口取消独立关闭选项；旧档案中的关闭选择恢复为跟随档案时间，档期未开放时仍保持原开放条件。常驻默认与已保存的手动入口保留。","恢复旧格式档案的镜层、心魔常驻默认选择；未解锁时可先保存常驻偏好，并显示所需主线条件。已保存的手动选择保持不变。","修复切换历史活动后旧限时任务定义丢失、导致首页及其他入口报错的问题；保留原任务进度与奖励。","活动与卡池筛选按钮自适应排列，消除中间大块留白，保留字号和按钮高度。","修复角色复活后战斗结算409，以及付费续关后丢失战斗现场、恢复再结算时的计数冲突；保留已扣费用与重复提交校验。","补齐结果页所需的助战资料，修复相关结算页面异常；补全角色剧情的主线前置条件提示。","资源和热更新下载跟随系统代理，备用下载引擎同步采用所选代理；保留分片、断点续传与完整性校验。","延长启动切换的排队等待，修复设备繁忙时进入本地游玩失败的问题。","完善游玩日志的默认记录、跨重启保留与导出，优化更新提示和版本检查。","修正部分镜界排行商店数据及原生界面文字、自动设置显示。"]};

function sameJson(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const ak = Object.keys(a).sort(), bk = Object.keys(b).sort();
  return ak.length === bk.length && ak.every((key, i) => key === bk[i] && sameJson(a[key], b[key]));
}

async function verifiedDiscoveryPayload(envelope) {
  if (!envelope || !sameJson(Object.keys(envelope).sort(), ['key_id','payload','schema','signature']) ||
      envelope.schema !== 1 || envelope.key_id !== 'release-manifest-v1' ||
      typeof envelope.payload !== 'string' || typeof envelope.signature !== 'string' ||
      !/^[a-f0-9]{768}$/.test(envelope.signature)) throw new Error('Invalid discovery envelope');
  const raw = new TextEncoder().encode(envelope.payload);
  if (raw.byteLength > 65536) throw new Error('Discovery payload is too large');
  const key = await crypto.subtle.importKey('jwk', UPDATE_KEY,
    { name:'RSASSA-PKCS1-v1_5', hash:'SHA-256' }, false, ['verify']);
  const signature = Uint8Array.from(envelope.signature.match(/../g), byte => parseInt(byte, 16));
  const message = new TextEncoder().encode('MAGIACN-APK-UPDATE-V1\n' + envelope.payload);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, signature, message)) throw new Error('Invalid publisher signature');
  const payload = JSON.parse(envelope.payload);
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('Invalid discovery payload');
  return payload;
}

function bound128Contract(client, payload) {
  const contract = RELEASE_128_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) || contract.version !== '1.3.128' || contract.display_version !== '1.2.8' ||
      contract.version_code !== 1713000880 || !/^[a-f0-9]{64}$/.test(contract.sha256 || '') ||
      !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') ||
      !contract.single_line_migration || typeof contract.single_line_migration !== 'object' || Array.isArray(contract.single_line_migration) ||
      !sameJson(Object.keys(contract.single_line_migration).sort(), Object.keys(DISCOVERY_MIGRATION).sort()) ||
      !contract.single_line_migration.from ||
      !sameJson(Object.keys(contract.single_line_migration.from).sort(), Object.keys(DISCOVERY_MIGRATION.from).sort()) ||
      !contract.single_line_migration.legacy_discovery ||
      !sameJson(Object.keys(contract.single_line_migration.legacy_discovery).sort(), ['display_version','version']) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.2.8-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('128 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field], payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field], contract[field]))) {
      throw new Error('128 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field], contract.corresponding_source[field])) {
      throw new Error('128 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}


function bound129Contract(client, payload) {
  const contract = RELEASE_129_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.2.9', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.129',display_version:'1.2.9'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.129' || contract.display_version !== '1.2.9' ||
      contract.version_code !== 1713000881 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.2.9-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('129 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('129 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('129 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

function bound130Contract(client, payload) {
  const contract = RELEASE_130_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.0', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.130',display_version:'1.3.0'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.130' || contract.display_version !== '1.3.0' ||
      contract.version_code !== 1713000882 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.0-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('130 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('130 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('130 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

function bound131Contract(client, payload) {
  const contract = RELEASE_131_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.1', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.131',display_version:'1.3.1'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.131' || contract.display_version !== '1.3.1' ||
      contract.version_code !== 1713000883 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.1-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('131 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('131 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('131 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

// Current132 binding is intentionally absent until producer-qualified staging.
const RELEASE_132_CONTRACT = {"version":"1.3.132","display_version":"1.3.2","version_code":1713000885,"sha256":"8ac0722cda21a724e6d807a0564173a94cf375b6ada7fe48562aa8dd44187b32","size":504141253,"source_commit":"761a993c67dfc195308a9be0349c8611d8fac953","corresponding_source":{"asset":"magireco-legacy-client-1.3.2-corresponding-source.zip","sha256":"421f82c0b4ed45fb0f6d28bde9073c7147c6ac796a74597cde0affe84e35172d","size":611496894},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.2","to_line":"1.2","legacy_discovery":{"display_version":"1.3.2","version":"1.3.132"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000885},"release_notes":["实际安装版本：1.3.2；1.3.132为兼容旧客户端的更新发现序号。覆盖安装保留存档与已安装资源。","修复旧档限时任务资料不完整引起的首页异常；调整战斗恢复确认和明确放弃流程，保留未成功放弃的战斗现场与已扣费用。","补齐第5章已核实关卡的结算数据，修正百祸挑战同分区错误前置条件，保留普通挑战和跨分区的原有门槛。","恢复部分活动的原版入口图片和已核实的选关角色；保留现有中文图片及原始剧情文本。","补入首次环彩羽特训的14项累计任务，按实际完成次数记录进度，并防止重复结算或领奖。","筛选按钮随可用宽度铺满整行；压缩游玩日志顶部及按钮留白，扩大日志正文区域；调整长关卡标题显示。","修正取消下载后的任务锁释放和首次连接失败的重试衔接，保留断点续传与完整性校验。","修正已通关关卡的自动战斗开关，普通AUTO不再误用三任务全完成门槛；自动周回继续按原条件判断。","恢复6家历史活动商店的259项商品及对应时间和库存，补齐两期活动共92个关卡的缺失代币掉落。","修复阿莉娜工作室3期活动的可能性因子扭蛋图标路径，使用同活动原始图标。","纳入resource54已核实的角色台词名称修订。"]};

function bound132Contract(client, payload) {
  const contract = RELEASE_132_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.2', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.132',display_version:'1.3.2'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.132' || contract.display_version !== '1.3.2' ||
      contract.version_code !== 1713000885 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.2-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('132 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('132 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('132 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

const RELEASE_133_CONTRACT = {"version":"1.3.133","display_version":"1.3.3","version_code":1713000887,"sha256":"1c31f585791ee343b9242eddeb168b0962fea7af28fc1ac8a0e0f614e962803a","size":619311116,"source_commit":"6f1fa0d1640fb6d581c5c155713bf6be500920a2","corresponding_source":{"asset":"magireco-legacy-client-1.3.3-corresponding-source.zip","sha256":"144a88c3357ee9158b2fac2873e987f20daf83ab8126b4d321b72f020e38b643","size":729655725},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.3","to_line":"1.2","legacy_discovery":{"display_version":"1.3.3","version":"1.3.133"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000887},"release_notes":["实际安装版本：1.3.3；1.3.133为兼容旧客户端的更新发现序号。覆盖安装保留存档与已安装资源。","补齐1025、1040活动商店及1040命运宝石兑换，保留1022训练商店；对应战斗获得活动币后可按库存兑换。","加入23期自选记忆扭蛋，保留12选4、消费、期次兑换币与商店期限；跨阶段共享币和1614延长期日历同步已纳入。","调整269个普通池及27个自选记忆池的本地平衡分布，保留原消费、十连次序、已有保底及兑换币规则。","常驻巡逻不再因档案时间早于历史开放日期而全部置灰；仍按本人真实章节通关条件开放区域。","按原关卡开放标记同步魔女化身与敌人图鉴解锁，并刷新图鉴页暖缓存；正常推进门槛保持。","Scene0原支援Pt商店两项票券与常驻入口保持一致，不再被早期历史日期隐藏；原价格、终身库存和Film.1推进门槛保留。","修复训练限定任务显示、结算计数与单领/批领；恢复1094的16项原任务，替换该期15项通用重建任务并保留旧领取记录。","修复历史百关模式借用常驻125关帮助的问题，保留各自关数、路由和已有存档；历史模式第101关继续正确拒绝。","补入12张已确认的原始横幅图片，保留既有图片与轮播日期/路由次序；真正缺图的条目保持空白。","纳入CN014公告中文批次；修复旧外部公告包遮蔽新APK内置内容，损坏或截断包回退内置包并保留自定义内容。","已知保留问题：起始和永远1049/1083真实活动入口尚待恢复；1040现采用AP入场而非KEY。最终实机回归由玩家反馈确认。"]};

function bound133Contract(client, payload) {
  const contract = RELEASE_133_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.3', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.133',display_version:'1.3.3'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.133' || contract.display_version !== '1.3.3' ||
      contract.version_code !== 1713000887 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.3-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('133 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('133 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('133 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

const RELEASE_135_CONTRACT = {"version":"1.3.135","display_version":"1.3.5","version_code":1713000889,"sha256":"8deec9afd8297cca489c8e8cf8ff766a4aacb1b507f7ef6f936efa71a9da0d7e","size":131473992,"source_commit":"50ede236f903b6ce9d9253fa32b4789e7d1c12b1","corresponding_source":{"asset":"magireco-legacy-client-1.3.5-corresponding-source.zip","sha256":"fd90681e9aa93ed02ee1d55ac276475d15bd7acec884948239967d2a42698d87","size":733668080},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.5","to_line":"1.2","legacy_discovery":{"version":"1.3.135","display_version":"1.3.5"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000889},"release_notes":["实际安装版本：1.3.5；更新发现编号为 1.3.135，版本代码 1713000889，覆盖此前误发版本号，不清除现有存档。","精简客户端至约 131 MB；离线资源改为第 17 包 cn_offline_update.zip，首次下载后复用，后续按包更新。","新增第 17 包签名、完整性检查及安装复用；中文公告资源包含 CN018。","修正选关场景误用战斗 BGM 的配置与切换逻辑；实际听感及剩余玩法由玩家继续测试。","每个仓库仅新增一份固定版本 APK，兼容下载入口转发；对应源码随版本提供。"]};

function bound135Contract(client, payload) {
  const contract = RELEASE_135_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.5', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.135',display_version:'1.3.5'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.135' || contract.display_version !== '1.3.5' ||
      contract.version_code !== 1713000889 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.5-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('135 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('135 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('135 GPL contract mismatch: ' + field);
    }
  }
  return contract;
}

const RELEASE_136_CONTRACT = {"version":"1.3.136","display_version":"1.3.6","version_code":1713000891,"sha256":"5d1877a62ebbeae6b22b239fd1d7a942061dc1e35a124ae5e59444f0bd41ab2f","size":131473992,"source_commit":"db37bf490a2e8fd663defa30cc6bab10ec3f73f1","corresponding_source":{"asset":"magireco-legacy-client-1.3.6-corresponding-source.zip","sha256":"3841b254539de3ed522871a2c3c99e32d70165d6e20c108c8a6d9904d5d40e36","size":736225508},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.6","to_line":"1.2","legacy_discovery":{"version":"1.3.136","display_version":"1.3.6"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000891},"release_notes":["实际安装版本：1.3.6；1.3.136 为兼容旧客户端的更新发现序号。覆盖安装保留存档与已安装资源。","修复1号 scenario 与2号 JS 热更新在重试、重下和资源恢复时丢失发行签名身份，导致下载完成后安装失败的问题。","保留签名与完整性校验、断点续传及已完成资源复用；保留用户离线导入，不修改玩法和第17资源包。"]};

function bound136Contract(client, payload) {
  const contract = RELEASE_136_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.6', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.136',display_version:'1.3.6'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.136' || contract.display_version !== '1.3.6' ||
      contract.version_code !== 1713000891 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.6-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('136 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('136 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('136 GPL contract mismatch: ' + field);
    }
  }
  if (payload.corresponding_source.url !== RELEASE_ROOT + contract.corresponding_source.asset) {
    throw new Error('136 GPL route mismatch');
  }
  return contract;
}

const RELEASE_137_CONTRACT = {"version":"1.3.137","display_version":"1.3.7","version_code":1713000893,"sha256":"f75d127deaf7599e83a27726887995c6b85244aa4f7cc670d732ef4818266718","size":132916552,"source_commit":"4920330321f606c6fa80997a5672121fcdce837d","corresponding_source":{"asset":"magireco-legacy-client-1.3.7-corresponding-source.zip","sha256":"64ae975ec5fcdbd1edb8ba7c1be60b57a4f921955e62d24baf3912679962ffc0","size":744700668},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.7","to_line":"1.2","legacy_discovery":{"version":"1.3.137","display_version":"1.3.7"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000893},"release_notes":["实际安装版本：1.3.7；1.3.137 为更新发现序号。覆盖安装保留存档与已安装资源。","修复公告归档加载内存过高，以及固定存档分片被64命名空间额度拒绝引发的清档失败和战斗入口409。","修正心魔结算对原生伤害统计的错误校验，保留真实奖励与重复提交校验；识别开战保存失败留下的准备记录，提供明确退出准备入口，避免残留记录阻挡后续战斗。","修复档案好友列表覆盖本地助战、导致部分主线助战全灰的问题；助战显示与开战统一按所选游玩日期校验，保留剧情指定助战。","修复已确认的敌方Doppel动画编号、御魂特训助战与再战周回、编队字段及海边缎带等活动的掉落映射。","启动与手动检查使用同一更新界面：热更新与APK可独立勾选，可用项默认全选；可查看当期及历史说明，双选先完成资源再更新APK。","本地游玩新增普通活动不激活选项，镜层和心魔独立选择；保留既有下载签名、完整性校验与离线导入。","修正多期卡池原图绑定，并按已核实原始资料补齐对应概率和十连保证；未确认的历史逐项权重及特殊阶梯规则继续单列。"]};

function bound137Contract(client, payload) {
  const contract = RELEASE_137_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.7', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.137',display_version:'1.3.7'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.137' || contract.display_version !== '1.3.7' ||
      contract.version_code !== 1713000893 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.7-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('137 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('137 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('137 GPL contract mismatch: ' + field);
    }
  }
  if (payload.corresponding_source.url !== RELEASE_ROOT + contract.corresponding_source.asset) {
    throw new Error('137 GPL route mismatch');
  }
  return contract;
}

const RELEASE_138_CONTRACT = {"version":"1.3.138","display_version":"1.3.8","version_code":1713000895,"sha256":"f140fd086be89b03e9ac65a47fc0cee1daa57561fb49dead6440bd34b9620e0c","size":134530376,"source_commit":"8fca049a800f5ef38588c76f54e260d04a1ec088","corresponding_source":{"asset":"magireco-legacy-client-1.3.8-corresponding-source.zip","sha256":"3f766f2b476f3875f643e35fd2adbccdd4db8e2947ab58a5671ee465192a6896","size":748347281},"single_line_migration":{"schema":2,"mode":"true-1.2-single-apk","minimum_version":"1.3.8","to_line":"1.2","legacy_discovery":{"version":"1.3.138","display_version":"1.3.8"},"old_1_3_manual_install_once":false,"from":{"source_commit":"4a1d01f4599927a889a015dc217f79e7fb0c75d8","size":462325970,"sha256":"e2fb1e34f87e95ac5cb5a20f9f60e7e9fd745510805d644d8cd3bcb1aa0e70f9","version_code":1713000858,"version":"1.3.4"},"minimum_code":1713000895},"release_notes":["实际安装版本：1.3.8；1.3.138 为更新发现序号。覆盖安装保留存档与已安装资源。","修复教程抽卡后的编队引导被遗留筛选条件锁住：引导中显示已拥有角色，完成引导后保留原筛选偏好。","修复教程战斗准备记录与原生教程类型不一致导致的恢复409，保留原战斗、奖励和重复提交校验。","保留1.3.7的本地助战、心魔结算、存储容量与活动修复，以及启动和手动更新双选界面。","支持后续个人发行的1.4、2.0及更高版本升级；仅信任MadeInMagius个人频道、固定发行仓库与发行签名，不接入组织或其他仓库的同名版本。升级仍按APK构建号判断，保留旧客户端的签名更新发现兼容。"]};

function bound138Contract(client, payload) {
  const contract = RELEASE_138_CONTRACT;
  const fields = ['version','display_version','version_code','sha256','size','source_commit',
                  'corresponding_source','single_line_migration','release_notes'];
  const migration = { ...DISCOVERY_MIGRATION, minimum_version:'1.3.8', minimum_code:contract?.version_code,
    legacy_discovery:{version:'1.3.138',display_version:'1.3.8'} };
  if (!contract || !sameJson(Object.keys(contract).sort(), [...fields].sort()) ||
      contract.version !== '1.3.138' || contract.display_version !== '1.3.8' ||
      contract.version_code !== 1713000895 ||
      !/^[a-f0-9]{64}$/.test(contract.sha256 || '') || !Number.isSafeInteger(contract.size) || contract.size <= 0 || contract.size > 1073741824 ||
      !/^[a-f0-9]{40}$/.test(contract.source_commit || '') || !sameJson(contract.single_line_migration,migration) ||
      !Array.isArray(contract.release_notes) || contract.release_notes.length === 0 || contract.release_notes.some(note => typeof note !== 'string' || !note) ||
      contract.corresponding_source?.asset !== 'magireco-legacy-client-1.3.8-corresponding-source.zip' ||
      !sameJson(Object.keys(contract.corresponding_source).sort(), ['asset','sha256','size']) ||
      !/^[a-f0-9]{64}$/.test(contract.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(contract.corresponding_source.size) || contract.corresponding_source.size <= 0) {
    throw new Error('138 release identity is not frozen and bound');
  }
  for (const field of fields) {
    if (!sameJson(client[field],payload[field]) ||
        (field !== 'corresponding_source' && !sameJson(payload[field],contract[field]))) {
      throw new Error('138 release contract mismatch: ' + field);
    }
  }
  for (const field of ['asset','sha256','size']) {
    if (!sameJson(payload.corresponding_source?.[field],contract.corresponding_source[field])) {
      throw new Error('138 GPL contract mismatch: ' + field);
    }
  }
  if (payload.corresponding_source.url !== RELEASE_ROOT + contract.corresponding_source.asset) {
    throw new Error('138 GPL route mismatch');
  }
  return contract;
}

async function releaseVersion(client, payload) {
  const discoveryFields = ['display_version', 'compatibility_discovery'];
  const hasDiscovery = discoveryFields.some(field => Object.hasOwn(client, field) || (payload && Object.hasOwn(payload, field)));
  if (!hasDiscovery) {
    const patch = /^1\.2\.(\d+)$/.exec(client.version || '');
    if (!patch || Number(patch[1]) >= 8 || client.version_code > 1713000870) throw new Error('Future releases require a bound signed discovery identity');
    return client.version;
  }
  const signed = await verifiedDiscoveryPayload(client.signed_update);
  const is128 = signed.version === '1.3.128';
  const is129 = signed.version === '1.3.129';
  const is130 = signed.version === '1.3.130';
  const is131 = signed.version === '1.3.131';
  const is132 = signed.version === '1.3.132';
  const is133 = signed.version === '1.3.133';
  const is135 = signed.version === '1.3.135';
  const is136 = signed.version === '1.3.136';
  const is137 = signed.version === '1.3.137';
  const is138 = signed.version === '1.3.138';
  const bound = is138 ? bound138Contract(client, signed) : is137 ? bound137Contract(client, signed) : is136 ? bound136Contract(client, signed) : is135 ? bound135Contract(client, signed) : is133 ? bound133Contract(client, signed) : is132 ? bound132Contract(client, signed) : is131 ? bound131Contract(client, signed) : is130 ? bound130Contract(client, signed) : is129 ? bound129Contract(client, signed) : is128 ? bound128Contract(client, signed) : null;
  const discovery = is138 ? '1.3.138' : is137 ? '1.3.137' : is136 ? '1.3.136' : is135 ? '1.3.135' : is133 ? '1.3.133' : is132 ? '1.3.132' : is131 ? '1.3.131' : is130 ? '1.3.130' : is129 ? '1.3.129' : is128 ? '1.3.128' : '1.3.127';
  const display = is138 ? '1.3.8' : is137 ? '1.3.7' : is136 ? '1.3.6' : is135 ? '1.3.5' : is133 ? '1.3.3' : is132 ? '1.3.2' : is131 ? '1.3.1' : is130 ? '1.3.0' : is129 ? '1.2.9' : is128 ? '1.2.8' : '1.2.7';
  const migration = bound ? bound.single_line_migration : DISCOVERY_MIGRATION;
  for (const field of ['display_version','compatibility_discovery','single_line_migration']) {
    if (!sameJson(client[field], signed[field])) throw new Error('Unsigned discovery field: ' + field);
  }
  const mapping = signed.compatibility_discovery;
  if (signed.version !== discovery || signed.display_version !== display ||
      !mapping || Array.isArray(mapping) || mapping.schema !== 1 ||
      mapping.discovery_version !== discovery || mapping.installed_public_version !== display ||
      !Number.isSafeInteger(signed.version_code) || signed.version_code <= 1713000868 || signed.version_code > 2147483647 || (!is128 && !is129 && !is130 && !is131 && !is132 && !is133 && !is135 && !is136 && !is137 && !is138 && signed.version_code > 1713000870) ||
      mapping.installed_version_code !== signed.version_code || mapping.same_published_apk !== true || mapping.separate_client_release !== false ||
      !sameJson(signed.single_line_migration, migration) ||
      !Array.isArray(signed.release_notes) || typeof signed.release_notes[0] !== 'string' ||
      !signed.release_notes[0].startsWith('实际安装版本：' + display) || !Array.from(signed.release_notes[0]).slice(0,160).join('').includes(discovery)) {
    throw new Error('Invalid explicit single-APK discovery mapping');
  }
  // release_version is the signed discovery identity, never a display override.
  for (const value of [signed.release_version, client.release_version]) {
    if (value !== undefined && value !== signed.version) throw new Error('Invalid release identity');
  }
  if (Object.hasOwn(client, 'release_version') && !Object.hasOwn(signed, 'release_version')) throw new Error('Unsigned release identity');
  for (const field of ['publisher','channel','package_name','source_commit','legacy_cert_sha256','release_cert_sha256','corresponding_source','apk_urls']) {
    if (!sameJson(client[field], signed[field])) throw new Error('Unsigned publisher identity: ' + field);
  }
  if (signed.publisher !== 'MadeInMagius' || signed.channel !== 'personal-1.1' ||
      signed.package_name !== 'io.kamihama.totentanz' || !/^[a-f0-9]{40}$/.test(signed.source_commit || '') ||
      signed.legacy_cert_sha256 !== 'a40da80a59d170caa950cf15c18c454d47a39b26989d8b640ecd745ba71bf5dc' ||
      signed.release_cert_sha256 !== '73b6fa55f2792a437fcc186cce529d1288b231ae43acfb0137068cd12b381705' ||
      signed.size > 1073741824 ||
      ['legacy_compatibility','upgrade_bridge'].some(field => Object.hasOwn(client, field) || Object.hasOwn(signed, field)) ||
      signed.corresponding_source?.asset !== 'magireco-legacy-client-' + display + '-corresponding-source.zip' ||
      !/^[a-f0-9]{64}$/.test(signed.corresponding_source.sha256 || '') ||
      !Number.isSafeInteger(signed.corresponding_source.size) || signed.corresponding_source.size <= 0) throw new Error('Invalid publisher identity');
  return signed.display_version;
}

function validClient(client) {
  const version = /^1\.2\.(\d+)$/.exec(client?.version || '');
  const acceptedVersion = (version && Number.isSafeInteger(Number(version[1])) && Number(version[1]) >= 5) ||
    (client?.version === '1.3.0' && client.version_code === 1713000882) ||
    (client?.version === '1.3.1' && client.version_code === 1713000883) ||
    (client?.version === '1.3.2' && client.version_code === 1713000885) ||
    (client?.version === '1.3.3' && client.version_code === 1713000887) ||
    (client?.version === '1.3.5' && client.version_code === 1713000889) ||
    (client?.version === '1.3.6' && client.version_code === 1713000891) ||
    (client?.version === '1.3.7' && client.version_code === 1713000893) ||
    (client?.version === '1.3.8' && client.version_code === 1713000895);
  return client && acceptedVersion &&
    Number.isSafeInteger(client.version_code) && client.version_code > 1713000864 &&
    /^[a-f0-9]{64}$/.test(client.sha256 || '') && Number.isSafeInteger(client.size) && client.size > 0;
}

function matchAsset(release, client, name) {
  if (!validClient(client) || !Array.isArray(release.assets)) return null;
  const assets = release.assets.filter(asset => asset?.name === name);
  if (assets.length !== 1) return null;
  const apk = assets[0];
  return Number.isSafeInteger(apk.id) && apk.id > 0 && apk.state === 'uploaded' &&
    apk.size === client.size && apk.digest === 'sha256:' + client.sha256 ? apk : null;
}

function validApkUrls(urls, apkName) {
  if (apkName === APK_138_NAME) return sameJson(urls, [RELEASE_ROOT + 'magireco-current-legacy-client.apk']);
  if (apkName === APK_137_NAME) return sameJson(urls, [RELAY_CURRENT_APK_URL]) || sameJson(urls, [RELEASE_ROOT + 'magireco-current-legacy-client.apk']);
  if (apkName === APK_136_NAME) return sameJson(urls, [RELAY_CURRENT_APK_URL]);
  const canonical = RELEASE_ROOT + apkName;
  return sameJson(urls, [canonical]) || sameJson(urls, [canonical, RELAY_CURRENT_APK_URL]) ||
    (apkName === APK_135_NAME && sameJson(urls, [RELAY_CURRENT_APK_URL]));
}

async function currentAsset(release, current) {
  if (futureDisplayVersion(current?.display_version ?? current?.version)) {
    return futureAsset(release, current);
  }
  const apkName = current?.version === '1.3.138' ? APK_138_NAME : current?.version === '1.3.137' ? APK_137_NAME : current?.version === '1.3.136' ? APK_136_NAME : current?.version === '1.3.135' ? APK_135_NAME : APK_NAME;
  const relayCurrent = ['1.3.135', '1.3.136', '1.3.137'].includes(current?.version) && current.apk === 'magireco-current-legacy-client.apk' &&
    current.apk_url === RELAY_CURRENT_APK_URL && sameJson(current.apk_urls, [RELAY_CURRENT_APK_URL]);
  const directCurrent = ['1.3.137', '1.3.138'].includes(current?.version) && current.apk === 'magireco-current-legacy-client.apk' &&
    current.apk_url === RELEASE_ROOT + current.apk && sameJson(current.apk_urls, [current.apk_url]);
  if (!current || (!relayCurrent && !directCurrent && (current.apk !== apkName || current.apk_url !== RELEASE_ROOT + apkName))) return null;
  try {
    let payload = null;
    if (current.signed_update !== undefined) {
      payload = JSON.parse(current.signed_update.payload);
      if (!payload || ['version', 'size', 'sha256', 'version_code'].some(key => payload[key] !== current[key]) ||
          !validApkUrls(payload.apk_urls, apkName) || current.apk_url !== payload.apk_urls[0]) return null;
    }
    // Verify discovery signatures and mapping before normalization; never rewrite signed bytes.
    // Existing ordinary 1.2.x metadata keeps its previous consistency-check behavior.
    const version = await releaseVersion(current, payload);
    const normalized = { ...current, version };
    const asset = matchAsset(release, normalized, apkName);
    if (version !== current.version) {
      const source = current.corresponding_source;
      const archives = release.assets?.filter(item => item.name === source.asset) || [];
      // Source delivery is being adjusted independently; an existing archive must still match.
      if (archives.length > 0 && (archives.length !== 1 || archives[0].state !== 'uploaded' || archives[0].size !== source.size ||
          archives[0].digest !== 'sha256:' + source.sha256)) return null;
    }
    return asset ? { asset, version } : null;
  } catch { return null; }
}

// Historical releases retain their frozen contracts above. New releases are
// authenticated by the same publisher key and identity, not a new source edit
// for every public version or legacy discovery number.
function canonicalVersion(value) {
  if (typeof value !== 'string' || !/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(value)) return null;
  const parts = value.split('.').map(Number);
  return parts.every(Number.isSafeInteger) && parts[0] > 0 ? parts : null;
}

function futureDisplayVersion(value) {
  const parts = canonicalVersion(value);
  if (!parts) return false;
  const floor = [1, 3, 8];
  for (let i = 0; i < floor.length; i++) if (parts[i] !== floor[i]) return parts[i] > floor[i];
  return false;
}

function futureMigration(migration, signed, display) {
  if (migration === undefined) return true;
  if (!migration || Array.isArray(migration) ||
      !sameJson(Object.keys(migration).sort(), Object.keys(DISCOVERY_MIGRATION).sort()) ||
      migration.schema !== 2 || migration.mode !== DISCOVERY_MIGRATION.mode ||
      migration.to_line !== DISCOVERY_MIGRATION.to_line ||
      !sameJson(migration.from, DISCOVERY_MIGRATION.from) ||
      migration.minimum_version !== display || migration.minimum_code !== signed.version_code ||
      migration.old_1_3_manual_install_once !== false ||
      !sameJson(migration.legacy_discovery, { version:signed.version, display_version:display })) return false;
  return true;
}

function futureMatchingAsset(release, name, identity) {
  const matches = release.assets?.filter(asset => asset?.name === name) || [];
  if (matches.length !== 1) return null;
  const asset = matches[0];
  return Number.isSafeInteger(asset.id) && asset.id > 0 && asset.state === 'uploaded' &&
    asset.size === identity.size && asset.digest === 'sha256:' + identity.sha256 ? asset : null;
}

// Exact owner-approved RC11 materials scope; never label it complete corresponding source.
const RELEASE140_SOURCE_MATERIALS = {"selected_source_leaf_count":199,"build_source_freeze_sha256":"d0a1ac9d537286d0eb5f78d4cf48628223ae06b235aba749f14e9d1610360f33","private_build_snapshot":{"commit":"f1ef604c69f34e5b1692dba4cd2721b44c8a5afc","tree":"644272b5bf0ea583ef269d6f18c944e1a7e149a7"},"sha256":"88ed6ebf9c766f59d1ba6dfd6cd236321ebd7474319adfa2e29f36318675d910","size":34734122,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.0-public-patch-third-party-source-materials.zip","version":"1.4.0","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.0-public-patch-third-party-source-materials.zip","apk_sha256":"6d4bd921ac41b2ea4f426b6aba9efadaad7b598fa5978a30a36900c3a062b242"};

// Exact owner-approved RC9 materials scope, preserving the earlier RC11 approval.
const RELEASE141_SOURCE_MATERIALS = {"selected_source_leaf_count":199,"build_source_freeze_sha256":"8b00a5c300770155f6adc998ed6edbcd695232b36b677f1cca9e6141ea1e6925","private_build_snapshot":{"commit":"4c59279373ecf9e0be33179697b216917d073c0c","tree":"7dd0e1fd38044e4da9e1d1e9d52e80b707ea0630"},"sha256":"ca96ec554bc21bee1615990e4324fea11588a1009eed835233b823e2a6538d1b","size":34743127,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.1-public-patch-third-party-source-materials.zip","version":"1.4.1","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.1-public-patch-third-party-source-materials.zip","apk_sha256":"ae081b57976961504b0aca9cca1a41764b48a444c66441572babd330b550a76b"};

// Exact owner-approved RC2 scope; historical 140 and 141 approvals remain unchanged.
const RELEASE142_SOURCE_MATERIALS = {"selected_source_leaf_count":199,"build_source_freeze_sha256":"890400a9e954040df3ff4a4557420cf6d2513f26e587d829bf2fbec9ad85b3c9","private_build_snapshot":{"commit":"9575c93834cc7c643d993d50e53547c957afe8c5","tree":"5735aeb76f2285209ef1be85614a3e77c32e5e7e"},"sha256":"107a75beddedc9e92005d24aaf2a9203b7062f41c01de43f498d2492adf5ce44","size":34744292,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.2-public-patch-third-party-source-materials.zip","version":"1.4.2","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.2-public-patch-third-party-source-materials.zip","apk_sha256":"b0bfb557d561100567a2db3245d31cde26ce8625391770385918cf1779c7c0d6"};

// Exact RC4 scope; historical 140/141/142 approvals are unchanged.
const RELEASE143_SOURCE_MATERIALS = {"selected_source_leaf_count":199,"build_source_freeze_sha256":"cba7ac6a784661d67d9916d6678a4db75cf50aa7515bcea3726c88c28d10e2cf","private_build_snapshot":{"commit":"9862183eca58fb7663edb49a3139f90ac693999e","tree":"83eefe96ed8f181df03b0eff62ef899fb1294fb6"},"sha256":"5aa238ba8af616ab64f21edf727294753a40484a2524bdd98dd237a062b8755d","size":34746202,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.3-public-patch-third-party-source-materials.zip","version":"1.4.3","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.3-public-patch-third-party-source-materials.zip","apk_sha256":"33ca7b1a00a5f4bb933ebfc88e8c26f6c45856f4010e28c7824d80387f62ea8c"};

// Exact RC2 scope; historical 140/141/142/143 approvals are unchanged.
const RELEASE144_SOURCE_MATERIALS = {"selected_source_leaf_count":199,"build_source_freeze_sha256":"a68969f58301cd7cafe2754a88dd5530efd4a3df0bc63956ebc2fd7c8b039f3b","private_build_snapshot":{"commit":"1b88480b86a9cd310b23427829d9d2d27765da45","tree":"6c04e5582dde217aaf3d36ca1ef18585db3412b8"},"sha256":"f7af9a2366cddfe758c39242f8c80384d5c6cd692168ff5f3c210d171150d7d9","size":34746599,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.4-public-patch-third-party-source-materials.zip","version":"1.4.4","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.4-public-patch-third-party-source-materials.zip","apk_sha256":"a5f286b3def40109b943ce7c981aba5d80ca663276307e53afdfb478209f29b8"};

// Exact build1003 identity; old144 and every historical contract remain unchanged.
const RELEASE144B1003_SOURCE_MATERIALS = {"selected_source_leaf_count":200,"build_source_freeze_sha256":"e97978cfe767574592352fe8374121b4cbb4054d7cbde25882a99834ab84733e","private_build_snapshot":{"commit":"7ce9dbd53eedce8c991b4f7930cba1ff2d831b17","tree":"811a3ae3fe0b4ee143a77abcc0e4d1841f112872"},"sha256":"6b3061e191bd1d7385ade5a7d5bf165cd56ff97a9736709899c6142fc799296f","size":34748979,"kind":"public_patch_and_third_party_source_materials","scope":"Public patch and third-party source materials only; private offline business implementation excluded.","complete_apk_corresponding_source":false,"asset":"magireco-legacy-client-1.4.4-b1713001003-public-patch-third-party-source-materials.zip","version":"1.4.4","url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-legacy-client-1.4.4-b1713001003-public-patch-third-party-source-materials.zip","apk_sha256":"af78bad30b572cbcdf41b019faf62a36196751349b5eb71d9dec3931d6c7919e"};
function approved144B1003(signed,display) {
  return display === '1.4.4' && signed.version === '1.3.144' && signed.version_code === 1713001003 &&
    signed.size === 137135680 && signed.sha256 === 'af78bad30b572cbcdf41b019faf62a36196751349b5eb71d9dec3931d6c7919e' && signed.source_commit === '7ce9dbd53eedce8c991b4f7930cba1ff2d831b17' &&
    signed.source_freeze_sha256 === 'e97978cfe767574592352fe8374121b4cbb4054d7cbde25882a99834ab84733e' && sameJson(signed.source_materials,RELEASE144B1003_SOURCE_MATERIALS);
}
// Exact separately approved revision3 publication; RSA/key policy remains unchanged.
export const RELEASE163_PUBLIC = {"version":"1.3.163","display_version":"1.6.3","version_code":1713001030,"sha256":"5715af939db509e2a82ca2436085a9f371aad0ca0e3a4c403d9937463852aa17","size":138352485,"source_commit":"7e2e543baa31cce2a623058bbd20640a9fbdc9ad","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://magireco-personal-release.pages.dev/maintenance/source/1.6.3/magia-1.6.3-b1713001030-four-profile-corresponding-source-7e2e543b.zip","size":480309975,"sha256":"b9d88e839dbe2b1f52d99f6da403981a251b4b23bbca1645b9c7e039c4cd1d47","source_commit":"7e2e543baa31cce2a623058bbd20640a9fbdc9ad","versions":["1.6.3","1.6.2","1.6.1","1.6.0"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.3-b1713001030.apk","sourceAsset":"magia-1.6.3-b1713001030-four-profile-corresponding-source-7e2e543b.zip","payloadSHA256":"6dd973cee3bdf3c4163d9135184fe876e2eaef18d6159321ee980d01c840d07f"};
async function approvedPublic163(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE163_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE163_PUBLIC[key]))) {
    throw new Error('Unapproved public revision3 identity');
  }
  return signed;
}
async function public163Asset(release, client) {
  const signed = await approvedPublic163(client);
  const asset = futureMatchingAsset(release, RELEASE163_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE163_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('Revision3 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE164_PUBLIC = {"version":"1.3.164","display_version":"1.6.4","version_code":1713001033,"sha256":"ce4f05ed0f8c13c4b468415e7ee71fc30a162c933cf1272d3010be5330aaf46d","size":140487567,"source_commit":"d566da53cee1fd3741ba0dff48ceab0bd37a90e6","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://magireco-personal-release.pages.dev/maintenance/source/1.6.4/MAGIA-1.6.4-b1713001033-current-source-d566da53.zip","size":398397088,"sha256":"0ea4d7825a0ffa30ae635f19c142cadb3d409b48ccd060dc2f37431b2324e8e8","source_commit":"d566da53cee1fd3741ba0dff48ceab0bd37a90e6","versions":["1.6.4"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.4-b1713001033.sha256-ce4f05ed0f8c13c4.apk","sourceAsset":"MAGIA-1.6.4-b1713001033-current-source-d566da53.zip","payloadSHA256":"91eb2240b66ce52685024bbbcac9ca383fbfa405c3e0e2701cf9154eb7de1f36"};
async function approvedPublic164(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE164_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE164_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.4 identity');
  }
  return signed;
}
async function public164Asset(release, client) {
  const signed = await approvedPublic164(client);
  const asset = futureMatchingAsset(release, RELEASE164_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE164_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.4 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE165_PUBLIC = {"version":"1.3.165","display_version":"1.6.5","version_code":1713001041,"sha256":"a1d25a8341305bb107607642161987d2f9eedb9ede7464db65fb0351398807b5","size":140536831,"source_commit":"238020b55832110545a8f75e4e1251dc1099daf5","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://magireco-personal-release.pages.dev/maintenance/source/1.6.5/MAGIA-1.6.5-b1713001041-current-source-238020b5.zip","size":371367786,"sha256":"85ab15bcddfd65f668a6e5b1cc2902ef7fdd1888376fd55b0dcd4cdd4ea75c9d","source_commit":"238020b55832110545a8f75e4e1251dc1099daf5","versions":["1.6.5"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.5-b1713001041.apk","sourceAsset":"MAGIA-1.6.5-b1713001041-current-source-238020b5.zip","payloadSHA256":"b7c81aedf85e5a292818d007832c824eb355361882d7f2059473b64307259db2"};
async function approvedPublic165(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE165_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE165_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.5 identity');
  }
  return signed;
}
async function public165Asset(release, client) {
  const signed = await approvedPublic165(client);
  const asset = futureMatchingAsset(release, RELEASE165_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE165_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.5 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE166_PUBLIC = {"version":"1.3.166","display_version":"1.6.6","version_code":1713001045,"sha256":"012ca8516d4c2f8713e61d7df41583c469927e92a2454f9c5f54d3fdaa67ac24","size":196237056,"source_commit":"09a89693615a7604c53b1a40b7ec837b2f7d0d5c","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.6.6/MAGIA-1.6.6-b1713001045-current-source-09a89693.zip","size":427148998,"sha256":"6b986824c15e57e682fdaa4ff01eda89f05413300668229e5b92a49ad2ee7072","source_commit":"09a89693615a7604c53b1a40b7ec837b2f7d0d5c","versions":["1.6.6"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.6-b1713001045.apk","sourceAsset":"MAGIA-1.6.6-b1713001045-current-source-09a89693.zip","payloadSHA256":"0d1a330a826ad132c8e3b5677c8676931e60268d8e7ac099267854a01c062315"};
async function approvedPublic166(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE166_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE166_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.6 identity');
  }
  return signed;
}
async function public166Asset(release, client) {
  const signed = await approvedPublic166(client);
  const asset = futureMatchingAsset(release, RELEASE166_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE166_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.6 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE167_PUBLIC = {"version":"1.3.167","display_version":"1.6.7","version_code":1713001047,"sha256":"022ca0eda5382cc4b26d7ff05bdacac81665cafc2ab00a87094c3ea20c481ac1","size":205260125,"source_commit":"76f6d5d82c078c47a4e41b021042a24eddf8c833","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.6.7/MAGIA-1.6.7-b1713001047-current-source-76f6d5d8.zip","size":436214042,"sha256":"342fd755820dbae3ae3859261aec1cf56684187d4741a663df373354a20f2b6d","source_commit":"76f6d5d82c078c47a4e41b021042a24eddf8c833","versions":["1.6.7"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.7-b1713001047.apk","sourceAsset":"MAGIA-1.6.7-b1713001047-current-source-76f6d5d8.zip","payloadSHA256":"ff7702240c464388a91098d0037f2654b7c34dd541860690c8008821795b613a"};
async function approvedPublic167(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE167_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE167_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.7 identity');
  }
  return signed;
}
async function public167Asset(release, client) {
  const signed = await approvedPublic167(client);
  const asset = futureMatchingAsset(release, RELEASE167_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE167_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.7 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE168_PUBLIC = {"version":"1.3.168","display_version":"1.6.8","version_code":1713001049,"sha256":"ead532008809d2009b3024329425d0f3603ee4d9fd9f49267bbc97f8e6ae37dc","size":206228344,"source_commit":"534f84754954a87e1d10ce7db3014cc992746848","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.6.8/MAGIA-1.6.8-b1713001049-current-source-534f8475.zip","size":437258297,"sha256":"e902b1e7fed19536ac8a7df3bb91e0d5d07c081b6840a4ed2e855bb73010759b","source_commit":"534f84754954a87e1d10ce7db3014cc992746848","versions":["1.6.8"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.8-b1713001049.apk","sourceAsset":"MAGIA-1.6.8-b1713001049-current-source-534f8475.zip","payloadSHA256":"10591d935f67159f11d7dfa842811a8bb8f96a35ccc6a11a01e9805b48bd38f0"};
async function approvedPublic168(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE168_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE168_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.8 identity');
  }
  return signed;
}
async function public168Asset(release, client) {
  const signed = await approvedPublic168(client);
  const asset = futureMatchingAsset(release, RELEASE168_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE168_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.8 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE169_PUBLIC = {"version":"1.3.169","display_version":"1.6.9","version_code":1713001051,"sha256":"d464a44cceb6fc41297c8c1d6e899fccfad3a34f46133cdaa13467fe2164e865","size":206232440,"source_commit":"0cc1cd3597ec4b6b396707eae4107de13ec1acc8","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.6.9/MAGIA-1.6.9-b1713001051-current-source-0cc1cd35.zip","size":437267729,"sha256":"b4d34d6bcaf5415d4782192e3e20694ed50a8962d4b8328330066b0c0902b18a","source_commit":"0cc1cd3597ec4b6b396707eae4107de13ec1acc8","versions":["1.6.9"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.6.9-b1713001051.apk","sourceAsset":"MAGIA-1.6.9-b1713001051-current-source-0cc1cd35.zip","payloadSHA256":"a7616eb1bc6db3d1b33215b86d40289cb9d94e73f6e462c1cd8000a2e9830fda"};
async function approvedPublic169(client) {
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE169_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE169_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.6.9 identity');
  }
  return signed;
}
async function public169Asset(release, client) {
  const signed = await approvedPublic169(client);
  const asset = futureMatchingAsset(release, RELEASE169_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE169_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.6.9 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE170_PUBLIC = {"version":"1.3.170","display_version":"1.7.0","version_code":1713001053,"sha256":"fb87b2e71a8f2bbb2bc08f50c379e5dac1b52d0b33733a8392cb93aa731450f4","size":206912545,"source_commit":"a3a87eb86b6e5b7de64fc613085314f44d913fc8","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.0/MAGIA-1.7.0-b1713001053-current-source-a3a87eb8.zip","size":437964152,"sha256":"6dcdd821cc16e4e81f5c70ed0ae6e7e5c4272a747511e5f1bafc9cde96440080","source_commit":"a3a87eb86b6e5b7de64fc613085314f44d913fc8","versions":["1.7.0"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.0-b1713001053.apk","sourceAsset":"MAGIA-1.7.0-b1713001053-current-source-a3a87eb8.zip","payloadSHA256":"23f6631988da204a5dec639559ce66ee2e7c946946c7bfa13a03272bce5e0f41"};
async function approvedPublic170(client) {
  if (!RELEASE170_PUBLIC) throw new Error("1.7.0 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE170_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE170_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.0 identity');
  }
  return signed;
}
async function public170Asset(release, client) {
  const signed = await approvedPublic170(client);
  const asset = futureMatchingAsset(release, RELEASE170_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE170_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.0 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE171_PUBLIC = {"version":"1.3.171","display_version":"1.7.1","version_code":1713001055,"sha256":"330ffb9d27b0ed8dcda5e269e3389480625106a709e50693c577b2743e38ab14","size":206916641,"source_commit":"286f9649275775653dd0de0159b040722a65ddc1","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.1/MAGIA-1.7.1-b1713001055-current-source-286f9649.zip","size":437973349,"sha256":"6f95e225d7fa73e7b1361bad8db5213e1c16ca74ffdb8f8f2b98f601158e9ea6","source_commit":"286f9649275775653dd0de0159b040722a65ddc1","versions":["1.7.1"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.1-b1713001055.apk","sourceAsset":"MAGIA-1.7.1-b1713001055-current-source-286f9649.zip","payloadSHA256":"94098a58af2bd990e8cbdc5abcadc1e18ce8fdba8c60d1edfc61c0071db67a53"};
async function approvedPublic171(client) {
  if (!RELEASE171_PUBLIC) throw new Error("1.7.1 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE171_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE171_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.1 identity');
  }
  return signed;
}
async function public171Asset(release, client) {
  const signed = await approvedPublic171(client);
  const asset = futureMatchingAsset(release, RELEASE171_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE171_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.1 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE172_PUBLIC = {"version":"1.3.172","display_version":"1.7.2","version_code":1713001059,"sha256":"403122f992257db892b5d28d5af34a9a747325838a18b96129a584ac9a4e2252","size":207109333,"source_commit":"225bf571826e641e4e7038392c9aa2ecc8882905","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.2/MAGIA-1.7.2-b1713001059-current-source-225bf571.zip","size":438201210,"sha256":"597b2904f10c6a82cbfed181513c9e19f9fc013c5f11bcbd79246bbf56523b70","source_commit":"225bf571826e641e4e7038392c9aa2ecc8882905","versions":["1.7.2"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.2-b1713001059.apk","sourceAsset":"MAGIA-1.7.2-b1713001059-current-source-225bf571.zip","payloadSHA256":"a83b2c1195a029207a6ac9879dd23a311e1e9fe130927706ab0abf9f9b99fb35"};
async function approvedPublic172(client) {
  if (!RELEASE172_PUBLIC) throw new Error("1.7.2 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE172_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE172_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.2 identity');
  }
  return signed;
}
async function public172Asset(release, client) {
  const signed = await approvedPublic172(client);
  const asset = futureMatchingAsset(release, RELEASE172_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE172_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.2 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE173_PUBLIC = {"version":"1.3.173","display_version":"1.7.3","version_code":1713001063,"sha256":"23c95afcdc557a9583920b036ea77c3b631f83b776c07b0f25e66f19059af9a8","size":207219925,"source_commit":"a123f22ae14f59438d0924f226fd7d9428c51e59","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.3/MAGIA-1.7.3-b1713001063-current-source-a123f22a.zip","size":438373771,"sha256":"5ad8077486389635b8bac1bdcfa51627c8aeda8e79a68e93d0be1cf74534f573","source_commit":"a123f22ae14f59438d0924f226fd7d9428c51e59","versions":["1.7.3"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.3-b1713001063.apk","sourceAsset":"MAGIA-1.7.3-b1713001063-current-source-a123f22a.zip","payloadSHA256":"650ce6adcaedc81381f782f2eeebde3c86e054fc101a1e5f644a375ec95d6c4c"};
async function approvedPublic173(client) {
  if (!RELEASE173_PUBLIC) throw new Error("1.7.3 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE173_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE173_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.3 identity');
  }
  return signed;
}
async function public173Asset(release, client) {
  const signed = await approvedPublic173(client);
  const asset = futureMatchingAsset(release, RELEASE173_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE173_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.3 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE174_PUBLIC = {"version":"1.3.174","display_version":"1.7.4","version_code":1713001065,"sha256":"51f2fe560868a65ed0ca4d924555ab03e926d4b46d17cc8307f53d78e50fb94d","size":207273173,"source_commit":"507f741bc91ec529d4c56fa79d78573cfea8b539","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.4/MAGIA-1.7.4-b1713001065-current-source-507f741b.zip","size":438423309,"sha256":"7c7fdc3fe02068366bf96f80052390a4aebc107f7b593722fc00396914b97b4f","source_commit":"507f741bc91ec529d4c56fa79d78573cfea8b539","versions":["1.7.4"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.4-b1713001065.apk","sourceAsset":"MAGIA-1.7.4-b1713001065-current-source-507f741b.zip","payloadSHA256":"b94c6ab90011ebfb65bde74fdd4f636f612643b37bf482769ade1589e1ab02b0"};
async function approvedPublic174(client) {
  if (!RELEASE174_PUBLIC) throw new Error("1.7.4 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE174_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE174_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.4 identity');
  }
  return signed;
}
async function public174Asset(release, client) {
  const signed = await approvedPublic174(client);
  const asset = futureMatchingAsset(release, RELEASE174_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE174_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.4 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE175_PUBLIC = {"version":"1.3.175","display_version":"1.7.5","version_code":1713001067,"sha256":"8455cd990682b47debefe03d22340178309282d766a218239a359f7e3d0a945b","size":207461589,"source_commit":"ea9baea01ba205ae5d63830976c2f1377f81064e","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.5/MAGIA-1.7.5-b1713001067-current-source-ea9baea0.zip","size":438540463,"sha256":"672fcc9a88743e9ac9ed8d7725ceb408c44d1dccc0bbf1ffa1cdc54d3b51e7cc","source_commit":"ea9baea01ba205ae5d63830976c2f1377f81064e","versions":["1.7.5"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.5-b1713001067.apk","sourceAsset":"MAGIA-1.7.5-b1713001067-current-source-ea9baea0.zip","payloadSHA256":"32af0c63faf93e566fde2f1e83c61366a571d4f373f391744ce0f7d0d049623a"};
async function approvedPublic175(client) {
  if (!RELEASE175_PUBLIC) throw new Error("1.7.5 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE175_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE175_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.5 identity');
  }
  return signed;
}
async function public175Asset(release, client) {
  const signed = await approvedPublic175(client);
  const asset = futureMatchingAsset(release, RELEASE175_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE175_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.5 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE176_PUBLIC = {"version":"1.3.176","display_version":"1.7.6","version_code":1713001069,"sha256":"06fe802c0ca40d7c15232f9ee63897fc90dd92a61113e8579529dfbba3e332db","size":208600277,"source_commit":"ddaabd0ef677246a2572affa8564deaddd93b800","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.6/MAGIA-1.7.6-b1713001069-current-source-ddaabd0e.zip","size":438568791,"sha256":"e68b930b859f71d20747dae3f6363ac9d97ff0672806dc810cf2f61b179684e8","source_commit":"ddaabd0ef677246a2572affa8564deaddd93b800","versions":["1.7.6"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.6-b1713001069.apk","sourceAsset":"MAGIA-1.7.6-b1713001069-current-source-ddaabd0e.zip","payloadSHA256":"3c59d46f6bb3b07147e21356e6ff4861b126c7a0d2885454670d12accd0d3f4a"};
async function approvedPublic176(client) {
  if (!RELEASE176_PUBLIC) throw new Error("1.7.6 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE176_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE176_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.6 identity');
  }
  return signed;
}
async function public176Asset(release, client) {
  const signed = await approvedPublic176(client);
  const asset = futureMatchingAsset(release, RELEASE176_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE176_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.6 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE177_PUBLIC = {"version":"1.3.177","display_version":"1.7.7","version_code":1713001071,"sha256":"5e62d223c0d863ba099b943f1bc3979c4a753db0915b5e8b7367bd8adec52a58","size":208254937,"source_commit":"7a64dbdeb72877e98811d3a96f7a4752bf1c5fcd","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.7/MAGIA-1.7.7-b1713001071-current-source-7a64dbde.zip","size":438286031,"sha256":"ba918861e5c0edb8380075a4b38d44583af3a9ec421df6852b1cd23ed601c29f","source_commit":"7a64dbdeb72877e98811d3a96f7a4752bf1c5fcd","versions":["1.7.7"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.7-b1713001071.apk","sourceAsset":"MAGIA-1.7.7-b1713001071-current-source-7a64dbde.zip","payloadSHA256":"545e96a521843c6f3276dd2df2dd49fb879795fcbb07bfe126a753c857d09c15"};
async function approvedPublic177(client) {
  if (!RELEASE177_PUBLIC) throw new Error("1.7.7 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE177_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE177_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.7 identity');
  }
  return signed;
}
async function public177Asset(release, client) {
  const signed = await approvedPublic177(client);
  const asset = futureMatchingAsset(release, RELEASE177_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE177_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.7 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE178_PUBLIC = {"version":"1.3.178","display_version":"1.7.8","version_code":1713001073,"sha256":"aec56eb54ef46c0c28c83df8d6afdb5f129d5a7731aac8b03875717ebd4aeffd","size":208271321,"source_commit":"7a4b5d57524b80a2103d66a366b73e1025d8ccee","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.8/MAGIA-1.7.8-b1713001073-current-source-7a4b5d57.zip","size":438322813,"sha256":"92abfb61d6206b4cc349e290a35721d0b1c71f013c6552b8a2d482422cd8f794","source_commit":"7a4b5d57524b80a2103d66a366b73e1025d8ccee","versions":["1.7.8"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.8-b1713001073.apk","sourceAsset":"MAGIA-1.7.8-b1713001073-current-source-7a4b5d57.zip","payloadSHA256":"e3a5aefb8f038bb5d6b1fb694fe1bea1c1bbda7fbdddc091b1f7b6afd6e5340d"};
async function approvedPublic178(client) {
  if (!RELEASE178_PUBLIC) throw new Error("1.7.8 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE178_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE178_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.8 identity');
  }
  return signed;
}
async function public178Asset(release, client) {
  const signed = await approvedPublic178(client);
  const asset = futureMatchingAsset(release, RELEASE178_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE178_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.8 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE179_PUBLIC = {"version":"1.3.179","display_version":"1.7.9","version_code":1713001075,"sha256":"ff2ab0348d510befe7f7bb059eddc0ee076e7dcc0dbc9ecd45688d53b343bab9","size":208295789,"source_commit":"3452c5594500b3f477885016095217657e0c9dce","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.7.9/MAGIA-1.7.9-b1713001075-current-source-3452c559.zip","size":438360289,"sha256":"f9d552d79d366fab88d5439232d3767669cc2959bd47254242bc4deb7d692340","source_commit":"3452c5594500b3f477885016095217657e0c9dce","versions":["1.7.9"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.7.9-b1713001075.apk","sourceAsset":"MAGIA-1.7.9-b1713001075-current-source-3452c559.zip","payloadSHA256":"575bf5cc5968c47b487b5bfd76cc9f80ca50169ef530b22b67cb9a1c44d57d01"};
async function approvedPublic179(client) {
  if (!RELEASE179_PUBLIC) throw new Error("1.7.9 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE179_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE179_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.7.9 identity');
  }
  return signed;
}
async function public179Asset(release, client) {
  const signed = await approvedPublic179(client);
  const asset = futureMatchingAsset(release, RELEASE179_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE179_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.7.9 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE180_PUBLIC = {"version":"1.3.180","display_version":"1.8.0","version_code":1713001077,"sha256":"b7b1fbb716330215426cfb708d0704dda94caff8962baa01943575ab5501e6f2","size":208402285,"source_commit":"84bdbd471ceb17baf9ddf1af6cd09bb5e7f29c27","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.0/MAGIA-1.8.0-b1713001077-current-source-84bdbd47.zip","size":438500677,"sha256":"db492bf5af58587c2c629189bef9927378923eab8ded499fa627a520ecc1f5ad","source_commit":"84bdbd471ceb17baf9ddf1af6cd09bb5e7f29c27","versions":["1.8.0"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.0-b1713001077.apk","sourceAsset":"MAGIA-1.8.0-b1713001077-current-source-84bdbd47.zip","payloadSHA256":"d3f443921a5ceab1106e38a69912aaf0d0a2a5ed4a50e4e65c9fad96769ab251"};
async function approvedPublic180(client) {
  if (!RELEASE180_PUBLIC) throw new Error("1.8.0 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE180_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE180_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.0 identity');
  }
  return signed;
}
async function public180Asset(release, client) {
  const signed = await approvedPublic180(client);
  const asset = futureMatchingAsset(release, RELEASE180_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE180_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.0 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE181_PUBLIC = {"version":"1.3.181","display_version":"1.8.1","version_code":1713001079,"sha256":"dd784ffa005ee85a05dca7b9c45a2390988032d94cdd0ca58964b537abeaf118","size":208512877,"source_commit":"314d425f48e7db26aefd789e2092d574481d1262","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.1/MAGIA-1.8.1-b1713001079-current-source-314d425f.zip","size":438587511,"sha256":"95e9daa7f7faaf94c7c9a51eda79e7abdbea2aaf80ccdea6d95e643b04b828d3","source_commit":"314d425f48e7db26aefd789e2092d574481d1262","versions":["1.8.1"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.1-b1713001079.apk","sourceAsset":"MAGIA-1.8.1-b1713001079-current-source-314d425f.zip","payloadSHA256":"9a3135ac9e68857fd2726e9d04c306736193249797b95b78676661a79671705d"};
async function approvedPublic181(client) {
  if (!RELEASE181_PUBLIC) throw new Error("1.8.1 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE181_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE181_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.1 identity');
  }
  return signed;
}
async function public181Asset(release, client) {
  const signed = await approvedPublic181(client);
  const asset = futureMatchingAsset(release, RELEASE181_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE181_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.1 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE182_PUBLIC = {"version":"1.3.182","display_version":"1.8.2","version_code":1713001080,"sha256":"8b5c6095b33611f77c5cdfd426167b8a2bfd8475068144e973822360b4d9f40b","size":209417653,"source_commit":"99c830eaba3a2259a94d6c2ed98711b827ec1429","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.2/MAGIA-1.8.2-b1713001080-current-source-99c830ea.zip","size":439598897,"sha256":"e75276ad44212cab0b7f31aa31c22f5eb5665889e6ad99c665d9674df6422fd9","source_commit":"99c830eaba3a2259a94d6c2ed98711b827ec1429","versions":["1.8.2"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.2-b1713001080.apk","sourceAsset":"MAGIA-1.8.2-b1713001080-current-source-99c830ea.zip","payloadSHA256":"1cfa274ea7426b43b690d3e4a85286ebfaa478d93bca63a3ee5cf09d07798291"};
async function approvedPublic182(client) {
  if (!RELEASE182_PUBLIC) throw new Error("1.8.2 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE182_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE182_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.2 identity');
  }
  return signed;
}
async function public182Asset(release, client) {
  const signed = await approvedPublic182(client);
  const asset = futureMatchingAsset(release, RELEASE182_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE182_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.2 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE183_PUBLIC = {"version":"1.3.183","display_version":"1.8.3","version_code":1713001081,"sha256":"e148ab49bc16081d104d294406ae6f80572fc0b49b4d3b95d8a3c863c015e396","size":209499573,"source_commit":"7666c5978a6778f8d38cc08e05f59f7f72d39416","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.3/MAGIA-1.8.3-b1713001081-current-source-7666c597.zip","size":439678383,"sha256":"48b9b97160c8da2e95e2adc9e1bb3bc952612edc3186a27e5d6a3d3036072301","source_commit":"7666c5978a6778f8d38cc08e05f59f7f72d39416","versions":["1.8.3"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.3-b1713001081.apk","sourceAsset":"MAGIA-1.8.3-b1713001081-current-source-7666c597.zip","payloadSHA256":"f971977e5dcd7aecb214452066c4cb311eea76f5cf8ba7285fa0b4af58944657"};
async function approvedPublic183(client) {
  if (!RELEASE183_PUBLIC) throw new Error("1.8.3 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE183_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE183_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.3 identity');
  }
  return signed;
}
async function public183Asset(release, client) {
  const signed = await approvedPublic183(client);
  const asset = futureMatchingAsset(release, RELEASE183_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE183_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.3 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE184_PUBLIC = {"version":"1.3.184","display_version":"1.8.4","version_code":1713001083,"sha256":"d982ed0135a853f54c628119f758a706ccb3b39ed37e65c0b3f19a07c254d92b","size":210577015,"source_commit":"47da708ebb288ffba1d48758d77e8e7ed4d4a408","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.4/MAGIA-1.8.4-b1713001083-current-source-47da708e.zip","size":440938903,"sha256":"2bee62946e5cfaecb08834a3fc60cc60475f8508aa60b24e2e0d548adfda4f16","source_commit":"47da708ebb288ffba1d48758d77e8e7ed4d4a408","versions":["1.8.4"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.4-b1713001083.apk","sourceAsset":"MAGIA-1.8.4-b1713001083-current-source-47da708e.zip","payloadSHA256":"5bdd2ea23a491ce27e06166ba56c92d68235a608f5623802380c4a2716e08439"};
async function approvedPublic184(client) {
  if (!RELEASE184_PUBLIC) throw new Error("1.8.4 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE184_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE184_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.4 identity');
  }
  return signed;
}
async function public184Asset(release, client) {
  const signed = await approvedPublic184(client);
  const asset = futureMatchingAsset(release, RELEASE184_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE184_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.4 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE185_PUBLIC = {"version":"1.3.185","display_version":"1.8.5","version_code":1713001087,"sha256":"923c36b41c545b218a06a33918f4c7c47e231488460a550969d1aab0c4179e44","size":212073069,"source_commit":"75f7c80033e6f694accca044b593e9ed70fbe9d6","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.5/MAGIA-1.8.5-b1713001087-current-source-75f7c800.zip","size":442349992,"sha256":"0b13d42a154d5de15748c03167aaaada8da6fac8ade64f5007af92a34c129dc0","source_commit":"75f7c80033e6f694accca044b593e9ed70fbe9d6","versions":["1.8.5"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.5-b1713001087.apk","sourceAsset":"MAGIA-1.8.5-b1713001087-current-source-75f7c800.zip","payloadSHA256":"b2489f3de6a74799ead43064f8ef82b278fa00e77715025e17b4ad09971cc74f"};
async function approvedPublic185(client) {
  if (!RELEASE185_PUBLIC) throw new Error("1.8.5 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE185_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE185_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.5 identity');
  }
  return signed;
}
async function public185Asset(release, client) {
  const signed = await approvedPublic185(client);
  const asset = futureMatchingAsset(release, RELEASE185_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE185_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.5 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE186_PUBLIC = {"version":"1.3.186","display_version":"1.8.6","version_code":1713001089,"sha256":"b7427beeda9a2370bcf9912558c8875bd66226ea6f9fe7df67e456aa1058f07d","size":212585990,"source_commit":"8758d3bbab656c76ba5cc9067fc9b57e2a101946","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.6/MAGIA-1.8.6-b1713001089-current-source-8758d3bb.zip","size":442865386,"sha256":"f581b0006884a63629223324f4dc388d16b72a63ec22834f6830a1c93d84f81e","source_commit":"8758d3bbab656c76ba5cc9067fc9b57e2a101946","versions":["1.8.6"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.6-b1713001089.apk","sourceAsset":"MAGIA-1.8.6-b1713001089-current-source-8758d3bb.zip","payloadSHA256":"7f43dd9885c04c451f9ccd6706366d8c7893d39d0801df2acbc361a592910164"};
async function approvedPublic186(client) {
  if (!RELEASE186_PUBLIC) throw new Error("1.8.6 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE186_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE186_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.6 identity');
  }
  return signed;
}
async function public186Asset(release, client) {
  const signed = await approvedPublic186(client);
  const asset = futureMatchingAsset(release, RELEASE186_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE186_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.6 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE187_PUBLIC = {"version":"1.3.187","display_version":"1.8.7","version_code":1713001090,"sha256":"796958af726b90ad3e45008ebcad72c019dd8b6f9d5d7fa555a74c587dda09cb","size":211255354,"source_commit":"b666156a88219a8df36ab0c8db49e10660a6e470","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.7/MAGIA-1.8.7-b1713001090-current-source-b666156a.zip","size":441337870,"sha256":"42d4e71a57925bd4a4892383686b84d87df3724eaba4c0bc6023b1d836ccb170","source_commit":"b666156a88219a8df36ab0c8db49e10660a6e470","versions":["1.8.7"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.7-b1713001090.apk","sourceAsset":"MAGIA-1.8.7-b1713001090-current-source-b666156a.zip","payloadSHA256":"e3dd1e964679e8dca2cbad5abd195d144d78e57f6a789fc73794490b22d1ebc3"};
async function approvedPublic187(client) {
  if (!RELEASE187_PUBLIC) throw new Error("1.8.7 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE187_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE187_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.7 identity');
  }
  return signed;
}
async function public187Asset(release, client) {
  const signed = await approvedPublic187(client);
  const asset = futureMatchingAsset(release, RELEASE187_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE187_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.7 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE188_PUBLIC = {"version":"1.3.188","display_version":"1.8.8","version_code":1713001091,"sha256":"2ecae067e9c220425cccfbbd087451f03698f500a57dc3edb74d0edf3022e00e","size":211464250,"source_commit":"fbe7f0cca9ed42f1b71605d035a3cbf3380270be","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.8/MAGIA-1.8.8-b1713001091-current-source-fbe7f0cc.zip","size":441507653,"sha256":"45b83c3c9922ed5e0756f618c15d531af13364e1c4c8506af8b665644854e2da","source_commit":"fbe7f0cca9ed42f1b71605d035a3cbf3380270be","versions":["1.8.8"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.8-b1713001091.apk","sourceAsset":"MAGIA-1.8.8-b1713001091-current-source-fbe7f0cc.zip","payloadSHA256":"6c7efe1a6e545ecc540f49f7171ba0a57123a019fd6592c2959b17c278db061b"};
async function approvedPublic188(client) {
  if (!RELEASE188_PUBLIC) throw new Error("1.8.8 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE188_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE188_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.8 identity');
  }
  return signed;
}
async function public188Asset(release, client) {
  const signed = await approvedPublic188(client);
  const asset = futureMatchingAsset(release, RELEASE188_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE188_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.8 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export const RELEASE189_PUBLIC = {"version":"1.3.189","display_version":"1.8.9","version_code":1713001092,"sha256":"e5e7dc6237668267aa8bff123216af387bcc308ed6627f8368bc6ee5b73285a1","size":211505210,"source_commit":"a90ec975e9a5bc3abd4e3e819df1233c9b996486","publication_status":"FINAL_RELEASE","corresponding_source":{"url":"https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/v1.8.9/MAGIA-1.8.9-b1713001092-current-source-a90ec975.zip","size":441586551,"sha256":"8f3b2a74bae588be31378cceb7e7ee6eeee2b293b89a3cf9493569208daeab76","source_commit":"a90ec975e9a5bc3abd4e3e819df1233c9b996486","versions":["1.8.9"],"format":"zip"},"apk_urls":["https://magireco-personal-release.pages.dev/magireco-current-legacy-client.apk","https://github.com/HiiragiNemu/ProgettoMagius-1/releases/download/latest/magireco-current-legacy-client.apk"],"apkAsset":"magireco-legacy-client-1.8.9-b1713001092.apk","sourceAsset":"MAGIA-1.8.9-b1713001092-current-source-a90ec975.zip","payloadSHA256":"e941c4530b68136dc873c5f8328ca11c1f938239d507c14246659aac9e0916dd"};
async function approvedPublic189(client) {
  if (!RELEASE189_PUBLIC) throw new Error("1.8.9 release not bound");
  const signed = await verifiedDiscoveryPayload(client?.signed_update);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(client.signed_update.payload)));
  const payloadSHA256 = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
  if (payloadSHA256 !== RELEASE189_PUBLIC.payloadSHA256 ||
      !Object.keys(signed).every(key => sameJson(client[key], signed[key])) ||
      !['version','display_version','version_code','sha256','size','source_commit','publication_status','corresponding_source','apk_urls'].every(key => sameJson(signed[key], RELEASE189_PUBLIC[key]))) {
    throw new Error('Unapproved public 1.8.9 identity');
  }
  return signed;
}
async function public189Asset(release, client) {
  const signed = await approvedPublic189(client);
  const asset = futureMatchingAsset(release, RELEASE189_PUBLIC.apkAsset, signed);
  const archive = futureMatchingAsset(release, RELEASE189_PUBLIC.sourceAsset, signed.corresponding_source);
  if (!asset || !archive) throw new Error('1.8.9 APK and corresponding source are synchronizing');
  return {asset,version:signed.display_version,version_code:signed.version_code};
}
export async function approvedBuildAssetName(client,fallback) {
  if(client?.version_code === 1713001092){await approvedPublic189(client);return RELEASE189_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001091){await approvedPublic188(client);return RELEASE188_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001090){await approvedPublic187(client);return RELEASE187_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001089){await approvedPublic186(client);return RELEASE186_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001087){await approvedPublic185(client);return RELEASE185_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001083){await approvedPublic184(client);return RELEASE184_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001081){await approvedPublic183(client);return RELEASE183_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001080){await approvedPublic182(client);return RELEASE182_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001079){await approvedPublic181(client);return RELEASE181_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001077){await approvedPublic180(client);return RELEASE180_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001075){await approvedPublic179(client);return RELEASE179_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001073){await approvedPublic178(client);return RELEASE178_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001071){await approvedPublic177(client);return RELEASE177_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001069){await approvedPublic176(client);return RELEASE176_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001067){await approvedPublic175(client);return RELEASE175_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001065){await approvedPublic174(client);return RELEASE174_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001063){await approvedPublic173(client);return RELEASE173_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001059){await approvedPublic172(client);return RELEASE172_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001055){await approvedPublic171(client);return RELEASE171_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001053){await approvedPublic170(client);return RELEASE170_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001051){await approvedPublic169(client);return RELEASE169_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001049){await approvedPublic168(client);return RELEASE168_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001047){await approvedPublic167(client);return RELEASE167_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001045){await approvedPublic166(client);return RELEASE166_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001041){await approvedPublic165(client);return RELEASE165_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001033){await approvedPublic164(client);return RELEASE164_PUBLIC.apkAsset;}
  if(client?.version_code === 1713001030){await approvedPublic163(client);return RELEASE163_PUBLIC.apkAsset;}
  if(client?.version_code !== 1713001003)return fallback;
  const signed=await verifiedDiscoveryPayload(client.signed_update);
  if(!approved144B1003(signed,signed.display_version) || !Object.keys(signed).every(k=>sameJson(client[k],signed[k])))
    throw new Error('Unapproved build-specific APK identity');
  return 'magireco-legacy-client-1.4.4-b1713001003.apk';
}

async function futureAsset(release, client) {
  if(client?.version_code === 1713001092 || client?.display_version === '1.8.9') return public189Asset(release,client);
  if(client?.version_code === 1713001091 || client?.display_version === '1.8.8') return public188Asset(release,client);
  if(client?.version_code === 1713001090 || client?.display_version === '1.8.7') return public187Asset(release,client);
  if(client?.version_code === 1713001089 || client?.display_version === '1.8.6') return public186Asset(release,client);
  if(client?.version_code === 1713001087 || client?.display_version === '1.8.5') return public185Asset(release,client);
  if(client?.version_code === 1713001083 || client?.display_version === '1.8.4') return public184Asset(release,client);
  if(client?.version_code === 1713001081 || client?.display_version === '1.8.3') return public183Asset(release,client);
  if(client?.version_code === 1713001080 || client?.display_version === '1.8.2') return public182Asset(release,client);
  if(client?.version_code === 1713001079 || client?.display_version === '1.8.1') return public181Asset(release,client);
  if(client?.version_code === 1713001077 || client?.display_version === '1.8.0') return public180Asset(release,client);
  if(client?.version_code === 1713001075 || client?.display_version === '1.7.9') return public179Asset(release,client);
  if(client?.version_code === 1713001073 || client?.display_version === '1.7.8') return public178Asset(release,client);
  if(client?.version_code === 1713001071 || client?.display_version === '1.7.7') return public177Asset(release,client);
  if(client?.version_code === 1713001069 || client?.display_version === '1.7.6') return public176Asset(release,client);
  if(client?.version_code === 1713001067 || client?.display_version === '1.7.5') return public175Asset(release,client);
  if(client?.version_code === 1713001065 || client?.display_version === '1.7.4') return public174Asset(release,client);
  if(client?.version_code === 1713001063 || client?.display_version === '1.7.3') return public173Asset(release,client);
  if(client?.version_code === 1713001059 || client?.display_version === '1.7.2') return public172Asset(release,client);
  if(client?.version_code === 1713001055 || client?.display_version === '1.7.1') return public171Asset(release,client);
  if(client?.version_code === 1713001053 || client?.display_version === '1.7.0') return public170Asset(release,client);
  if(client?.version_code === 1713001051 || client?.display_version === '1.6.9') return public169Asset(release,client);
  if(client?.version_code === 1713001049 || client?.display_version === '1.6.8') return public168Asset(release,client);
  if(client?.version_code === 1713001047 || client?.display_version === '1.6.7') return public167Asset(release,client);
  if(client?.version_code === 1713001045 || client?.display_version === '1.6.6') return public166Asset(release,client);
  if(client?.version_code === 1713001041 || client?.display_version === '1.6.5') return public165Asset(release,client);
  if(client?.version_code === 1713001033 || client?.display_version === '1.6.4') return public164Asset(release,client);
  if(client?.version_code === 1713001030 || client?.display_version === '1.6.3') return public163Asset(release,client);
  const signed = await verifiedDiscoveryPayload(client.signed_update);
  const display = signed.display_version ?? signed.version;
  const fields = ['version','display_version','version_code','sha256','size','publisher','channel','package_name',
    'source_commit','legacy_cert_sha256','release_cert_sha256','corresponding_source','source_materials','apk_urls','release_notes',
    'compatibility_discovery','single_line_migration','release_version'];
  for (const field of fields) {
    if (!sameJson(client[field], signed[field])) throw new Error('Unsigned future release identity: ' + field);
  }
  if (!futureDisplayVersion(display) || !canonicalVersion(signed.version) ||
      !Number.isSafeInteger(signed.version_code) || signed.version_code <= 1713000895 || signed.version_code > 2147483647 ||
      !Number.isSafeInteger(signed.size) || signed.size <= 0 || signed.size > 1073741824 ||
      !/^[a-f0-9]{64}$/.test(signed.sha256 || '') ||
      signed.publisher !== 'MadeInMagius' || signed.channel !== 'personal-1.1' ||
      signed.package_name !== 'io.kamihama.totentanz' || !/^[a-f0-9]{40}$/.test(signed.source_commit || '') ||
      signed.legacy_cert_sha256 !== 'a40da80a59d170caa950cf15c18c454d47a39b26989d8b640ecd745ba71bf5dc' ||
      signed.release_cert_sha256 !== '73b6fa55f2792a437fcc186cce529d1288b231ae43acfb0137068cd12b381705' ||
      ['legacy_compatibility','upgrade_bridge'].some(field => Object.hasOwn(client, field) || Object.hasOwn(signed, field)) ||
      (signed.release_version !== undefined && signed.release_version !== signed.version) ||
      !Array.isArray(signed.release_notes) || signed.release_notes.length === 0 ||
      signed.release_notes.some(note => typeof note !== 'string' || !note.trim())) {
    throw new Error('Invalid future publisher identity');
  }
  const mapping = signed.compatibility_discovery;
  if (mapping !== undefined) {
    if (!mapping || Array.isArray(mapping) || mapping.schema !== 1 ||
        mapping.discovery_version !== signed.version || mapping.installed_public_version !== display ||
        mapping.installed_version_code !== signed.version_code || mapping.same_published_apk !== true ||
        mapping.separate_client_release !== false) throw new Error('Invalid future discovery mapping');
  } else if (signed.version !== display) {
    throw new Error('Future discovery alias requires an explicit mapping');
  }
  if (!futureMigration(signed.single_line_migration, signed, display)) throw new Error('Invalid future migration');
  const apkName = approved144B1003(signed,display) ? 'magireco-legacy-client-1.4.4-b1713001003.apk' : 'magireco-legacy-client-' + display + '.apk';
  const currentName = 'magireco-current-legacy-client.apk';
  const currentUrl = RELEASE_ROOT + currentName;
  if (!sameJson(signed.apk_urls, [currentUrl]) || client.apk !== currentName || client.apk_url !== currentUrl ||
      (signed.apk !== undefined && signed.apk !== client.apk) ||
      (signed.apk_url !== undefined && signed.apk_url !== client.apk_url)) throw new Error('Invalid future APK route');
  let source = signed.corresponding_source;
  let sourceName = 'magireco-legacy-client-' + display + '-corresponding-source.zip';
  if (signed.source_materials !== undefined) {
    const approved140 = display === '1.4.0' && signed.version === '1.3.140' &&
        signed.version_code === 1713000900 && signed.size === 134673736 &&
        signed.sha256 === '6d4bd921ac41b2ea4f426b6aba9efadaad7b598fa5978a30a36900c3a062b242' &&
        signed.source_commit === 'f1ef604c69f34e5b1692dba4cd2721b44c8a5afc' &&
        sameJson(signed.source_materials, RELEASE140_SOURCE_MATERIALS);
    const approved141 = display === '1.4.1' && signed.version === '1.3.141' &&
        signed.version_code === 1713000902 && signed.size === 136913819 &&
        signed.sha256 === 'ae081b57976961504b0aca9cca1a41764b48a444c66441572babd330b550a76b' &&
        signed.source_commit === '4c59279373ecf9e0be33179697b216917d073c0c' &&
        signed.source_freeze_sha256 === '8b00a5c300770155f6adc998ed6edbcd695232b36b677f1cca9e6141ea1e6925' &&
        sameJson(signed.source_materials, RELEASE141_SOURCE_MATERIALS);
    const approved142 = display === '1.4.2' && signed.version === '1.3.142' &&
        signed.version_code === 1713000903 && signed.size === 136950683 &&
        signed.sha256 === 'b0bfb557d561100567a2db3245d31cde26ce8625391770385918cf1779c7c0d6' &&
        signed.source_commit === '9575c93834cc7c643d993d50e53547c957afe8c5' &&
        signed.source_freeze_sha256 === '890400a9e954040df3ff4a4557420cf6d2513f26e587d829bf2fbec9ad85b3c9' &&
        sameJson(signed.source_materials, RELEASE142_SOURCE_MATERIALS);
    const approved143 = display === '1.4.3' && signed.version === '1.3.143' &&
        signed.version_code === 1713000904 && signed.size === 136958875 &&
        signed.sha256 === '33ca7b1a00a5f4bb933ebfc88e8c26f6c45856f4010e28c7824d80387f62ea8c' && signed.source_commit === '9862183eca58fb7663edb49a3139f90ac693999e' &&
        signed.source_freeze_sha256 === 'cba7ac6a784661d67d9916d6678a4db75cf50aa7515bcea3726c88c28d10e2cf' &&
        sameJson(signed.source_materials, RELEASE143_SOURCE_MATERIALS);
    const approved144 = display === '1.4.4' && signed.version === '1.3.144' &&
        signed.version_code === 1713001002 && signed.size === 137061952 &&
        signed.sha256 === 'a5f286b3def40109b943ce7c981aba5d80ca663276307e53afdfb478209f29b8' && signed.source_commit === '1b88480b86a9cd310b23427829d9d2d27765da45' &&
        signed.source_freeze_sha256 === 'a68969f58301cd7cafe2754a88dd5530efd4a3df0bc63956ebc2fd7c8b039f3b' &&
        sameJson(signed.source_materials, RELEASE144_SOURCE_MATERIALS);
    if (source !== undefined || (!approved140 && !approved141 && !approved142 && !approved143 && !approved144 && !approved144B1003(signed,display))) {
      throw new Error('Unapproved source materials scope or artifact identity');
    }
    source = signed.source_materials;
    sourceName = source.asset;
  } else if (!source || Array.isArray(source) || source.asset !== sourceName || source.url !== RELEASE_ROOT + sourceName ||
      !/^[a-f0-9]{64}$/.test(source.sha256 || '') || !Number.isSafeInteger(source.size) || source.size <= 0) {
    throw new Error('Invalid future corresponding source');
  }
  const asset = futureMatchingAsset(release, apkName, signed);
  const archive = futureMatchingAsset(release, sourceName, source);
  const hasArchive = release.assets?.some(item => item?.name === sourceName);
  // Keep signed source identity and APK checks; withdrawal only changes archive availability.
  if (!asset || (hasArchive && !archive)) throw new Error('Future release assets are synchronizing');
  return { asset, version:display, version_code:signed.version_code };
}

async function fetchJson(url, headers) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok) throw new Error('Release source temporarily unavailable.');
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export async function readMagirecoRelease(env) {
  const token = env?.GITHUB_RELEASES_TOKEN;
  if (!token) throw new Error('Release mirror is not configured.');
  const publicHeaders = { Accept: 'application/json', 'Cache-Control': 'no-cache', 'User-Agent': 'MadeInMagius-Site/2.0' };
  const [client, release] = await Promise.all([
    fetchJson(METADATA_ROOT + METADATA_NAME, publicHeaders).catch(() => null),
    fetchJson(REPO_API + '/releases/tags/latest', {
      Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token,
      'User-Agent': 'MadeInMagius-Site/2.0', 'X-GitHub-Api-Version': '2022-11-28',
      'Cache-Control': 'no-cache',
    }),
  ]);
  try {
    return await selectMagirecoRelease(client, release);
  } catch {
    // One independent, bounded source; no retry loop or Workers quota dependency.
    const publicClient = await fetchJson(RELEASE_ROOT + METADATA_NAME, publicHeaders);
    return selectMagirecoRelease(publicClient, release);
  }
}

// Shared offline/live selection: no network, token, environment or key override.
export async function selectMagirecoRelease(client, release) {
  if (!release || release.draft || release.prerelease) {
    throw new Error('The release is synchronizing. Please refresh shortly.');
  }
  const selected = await currentAsset(release, client);
  if (!selected) throw new Error('The release is synchronizing. Please refresh shortly.');
  const { asset: apk, version } = selected;
  // Pin the upstream asset ID for this request, not the mutable "latest" URL.
  // A replaced asset yields an error rather than silently sending another APK.
  return {
    version,
    version_code: selected.version_code ?? client.version_code,
    size: client.size,
    sha256: client.sha256,
    source: 'current',
    updated: client.updated || apk.updated_at || null,
    download: './downloads/magireco/android?sha256=' + client.sha256,
    asset: {
      id: apk.id,
      name: 'magireco-cn-' + version + '.apk',
      size: client.size,
      digest: 'sha256:' + client.sha256,
      content_type: 'application/vnd.android.package-archive',
      url: REPO_API + '/releases/assets/' + apk.id,
    },
  };
}
