import type { Season, SandboxMode, SolarTermData, TermKey } from '@/types'

export const SEASON_TO_SANDBOX: Record<Season, SandboxMode> = {
  spring: 'qingming',
  summer: 'xiazhi',
  autumn: 'qiufen',
  winter: 'daxue',
}

export const SEASON_TO_TERM: Record<Season, TermKey> = {
  spring: 'lichun',
  summer: 'lixia',
  autumn: 'liqiu',
  winter: 'lidong',
}

export const TERM_TO_SANDBOX: Record<TermKey, SandboxMode> = {
  lichun: 'qingming', yushui: 'qingming', jingzhe: 'qingming', chunfen: 'qingming', qingming: 'qingming', guyu: 'qingming',
  lixia: 'xiazhi', xiaoman: 'xiazhi', mangzhong: 'xiazhi', xiazhi: 'xiazhi', xiaoshu: 'xiazhi', dashu: 'xiazhi',
  liqiu: 'qiufen', chushu: 'qiufen', bailu: 'qiufen', qiufen: 'qiufen', hanlu: 'qiufen', shuangjiang: 'qiufen',
  lidong: 'daxue', xiaoxue: 'daxue', daxue: 'daxue', dongzhi: 'daxue', xiaohan: 'daxue', dahan: 'daxue',
}

export const SEASON_HERO: Record<Season, { tag: string; accent: string }> = {
  spring: { tag: '春生 · 东风解冻', accent: 'text-emerald-400' },
  summer: { tag: '夏长 · 万物繁茂', accent: 'text-cyan-400' },
  autumn: { tag: '秋收 · 金风送爽', accent: 'text-amber-400' },
  winter: { tag: '冬藏 · 蛰虫伏藏', accent: 'text-slate-300' },
}

export const SANDBOX_TABS: { mode: SandboxMode; label: string }[] = [
  { mode: 'qingming', label: '清明烟雨' },
  { mode: 'xiazhi', label: '夏至夜火' },
  { mode: 'qiufen', label: '秋分金浪' },
  { mode: 'daxue', label: '大雪故宫' },
]

export const solarTermsData: Record<TermKey, SolarTermData> = {
  lichun: { id: 'lichun', order: 1, season: 'spring', title: '立春', en: 'Lichun', date: '2月3日 - 5日', dateRange: '2月3日—2月18日', desc: '立春，二十四节气之首。春气始而万物生，岁之轮回，由此而始。春风和煦，万物解冻，新芽蕴积庞大生命张力。', summary: '阳气初生，万物萌动。养生以养肝为主，宜升发疏泄，少酸多甘。', tag: '春始之象', emoji: '🌱', poem: '律回岁晚冰霜少，春到人间草木知。', yi: ['早睡早起', '适度户外活动', '食温甘之味'] },
  yushui: { id: 'yushui', order: 2, season: 'spring', title: '雨水', en: 'Yushui', date: '2月18日 - 20日', dateRange: '2月19日—3月5日', desc: '雨水节气期间，气温渐升，冰雪融化，降雨开始并渐增。草木随之萌动，春雨润物无声。', summary: '春雨渐增，湿气渐升。注意健脾祛湿，护好关节与呼吸道。', tag: '大地温润', emoji: '☔', poem: '随风潜入夜，润物细无声。', yi: ['保暖防湿', '饮温水', '食健脾之物'] },
  jingzhe: { id: 'jingzhe', order: 3, season: 'spring', title: '惊蛰', en: 'Jingzhe', date: '3月5日 - 7日', dateRange: '3月6日—3月20日', desc: '万物出乎震，震为雷，故曰惊蛰。春雷始鸣，惊醒蛰伏于土中的昆虫百兽，破土而出，迎接新生。', summary: '春雷始鸣，蛰虫苏醒。防风邪、清肝火，饮食宜清淡。', tag: '破土而生', emoji: '🦋', poem: '微雨众卉新，一雷惊蛰始。', yi: ['防风避寒', '清淡饮食', '适度运动'] },
  chunfen: { id: 'chunfen', order: 4, season: 'spring', title: '春分', en: 'Chunfen', date: '3月20日 - 22日', dateRange: '3月21日—4月4日', desc: '春分者，阴阳相半也，故昼夜均而寒暑平。玄鸟翩跹，雷乃发声，电光初见，天地一派均衡生机。', summary: '昼夜平分，阴阳相半。养生重平衡，勿偏补偏泄。', tag: '昼夜均平', emoji: '🐦', poem: '日月均分昼夜平，花明柳暗照春晴。', yi: ['平衡作息', '均衡饮食', '踏青赏花'] },
  qingming: { id: 'qingming', order: 5, season: 'spring', title: '清明', en: 'Qingming', date: '4月4日 - 6日', dateRange: '4月5日—4月19日', desc: '时万物皆洁齐而清明，盖时当气清景明，万物皆显。细雨纷纷，柳丝依依，水面泛起清幽波澜。', summary: '气清景明，追思怀远。疏泄肝气，注意情绪调适与出行安全。', tag: '烟雨江南', emoji: '🌧️', poem: '清明时节雨纷纷，路上行人欲断魂。', yi: ['踏青扫墓', '食青团应节', '防潮防敏'] },
  guyu: { id: 'guyu', order: 6, season: 'spring', title: '谷雨', en: 'Guyu', date: '4月19日 - 21日', dateRange: '4月20日—5月5日', desc: '雨生百谷，春之尾声。萍始生，鸣鸠拂羽，戴胜降桑，雨水充沛，谷物得以茁壮生长。', summary: '雨生百谷，春末夏初。健脾利湿，为入夏做准备。', tag: '雨生百谷', emoji: '🌾', poem: '谷雨春光晓，山川黛色青。', yi: ['品新茶', '祛湿健脾', '防过敏'] },
  lixia: { id: 'lixia', order: 7, season: 'summer', title: '立夏', en: 'Lixia', date: '5月5日 - 7日', dateRange: '5月6日—5月20日', desc: '立夏宣告夏日的开始。万物至此皆长大，绿树浓荫，蝉鸣初显，热量与生命的势能开始蓬勃张扬。', summary: '夏始立，心气渐旺。养心安神，防暑热于未发。', tag: '夏之始序', emoji: '☀️', poem: '立夏麦抽穗，林中百鸟飞。', yi: ['午休养心', '食清淡', '早晚锻炼'] },
  xiaoman: { id: 'xiaoman', order: 8, season: 'summer', title: '小满', en: 'Xiaoman', date: '5月20日 - 22日', dateRange: '5月21日—6月5日', desc: '小满，指麦类等夏熟作物籽粒灌浆饱满，但尚未成熟，只是“小满”，寓意进退有度的中庸哲理。', summary: '物致于此小得盈满。清热利湿，防皮肤与脾胃问题。', tag: '灌浆盈满', emoji: '🌾', poem: '小满温度升，农事日渐忙。', yi: ['防暑降温', '饮食清淡', '保持通风'] },
  mangzhong: { id: 'mangzhong', order: 9, season: 'summer', title: '芒种', en: 'Mangzhong', date: '6月5日 - 7日', dateRange: '6月6日—6月20日', desc: '芒种者，有芒之谷可稼种矣。螳螂初生，鵙始鸣叫，田间一派抢收抢种的繁忙景象。', summary: '忙种时节，湿热并重。补水防暑，兼顾脾胃。', tag: '麦黄插秧', emoji: '🌱', poem: '芒种忙，麦上场，稻插秧。', yi: ['多饮水', '食时令瓜果', '午间小憩'] },
  xiazhi: { id: 'xiazhi', order: 10, season: 'summer', title: '夏至', en: 'Xiazhi', date: '6月21日 - 22日', dateRange: '6月21日—7月6日', desc: '夏至日，太阳几乎直射北回归线，北半球昼最长、夜最短。夏夜星空，萤火纷飞，蛙声蝉鸣交织成趣。', summary: '阳极于夏至，一阴始生。护阳亦养阴，防暑勿过寒。', tag: '极昼萤火', emoji: '🌌', poem: '绿筠尚含粉，蓬蓬竹下凉。', yi: ['晚睡早起', '午间小憩', '食清补'] },
  xiaoshu: { id: 'xiaoshu', order: 11, season: 'summer', title: '小暑', en: 'Xiaoshu', date: '7月6日 - 8日', dateRange: '7月7日—7月21日', desc: '温风至，蟋蟀居宇，鹰始鸷。暑气上腾而未达极致，故谓之小暑，湿热交蒸，万物盛长。', summary: '暑气渐盛，湿热交蒸。清暑化湿，护心脾。', tag: '温风始至', emoji: '🦗', poem: '小暑金将伏，微黄麦渐秋。', yi: ['避暑通风', '食新米', '适量出汗'] },
  dashu: { id: 'dashu', order: 12, season: 'summer', title: '大暑', en: 'Dashu', date: '7月22日 - 24日', dateRange: '7月22日—8月6日', desc: '大暑是中国一年中日照最多、最炎热的节气。盛夏酷热，万物在滚滚烈日中极速成长，也是风雷雨露频频造访的壮丽时期。', summary: '一年中最热之时。防暑降温，益气生津，慎防「暑湿」。', tag: '盛夏之极', emoji: '🔥', poem: '何以消烦暑，端坐一院凉。', yi: ['多喝水', '食瓜果', '避暑纳凉'] },
  liqiu: { id: 'liqiu', order: 13, season: 'autumn', title: '立秋', en: 'Liqiu', date: '8月7日 - 9日', dateRange: '8月7日—8月22日', desc: '秋风渐至，一叶落而知秋。立秋宣告秋季的开始，热气渐退，万物由“生长”转入“收敛与结果”。', summary: '秋气始至，暑热未消。润燥养肺，渐收渐敛。', tag: '秋之初序', emoji: '🍂', poem: '一叶落知秋，秋风至此凉。', yi: ['早卧早起', '食梨润燥', '适度添衣'] },
  chushu: { id: 'chushu', order: 14, season: 'autumn', title: '处暑', en: 'Chushu', date: '8月22日 - 24日', dateRange: '8月23日—9月7日', desc: '处，止也，暑气至此而止矣。鹰乃祭鸟，天地始肃，禾乃登场，暑热渐退而新凉初显。', summary: '暑气将止，凉燥渐显。滋阴润肺，防「秋燥」。', tag: '暑气将止', emoji: '🌾', poem: '处暑无三日，新凉直万金。', yi: ['防燥润肺', '早睡早起', '适度运动'] },
  bailu: { id: 'bailu', order: 15, season: 'autumn', title: '白露', en: 'Bailu', date: '9月7日 - 9日', dateRange: '9月8日—9月22日', desc: '白露凝结，天气渐凉。由于温差增大，夜间水汽凝结在草木上形成晶莹白色露珠，渲染出一幅静美秋色画卷。', summary: '露凝而白，夜凉日燥。养肺防燥，护好咽喉与皮肤。', tag: '晨露晶莹', emoji: '💧', poem: '露从今夜白，月是故乡明。', yi: ['添衣防凉', '食温润', '早卧早起'] },
  qiufen: { id: 'qiufen', order: 16, season: 'autumn', title: '秋分', en: 'Qiufen', date: '9月22日 - 24日', dateRange: '9月23日—10月7日', desc: '秋分这天，太阳直射赤道，昼夜等长。金色麦浪在旷野中随风翻涌，大丰收的喜悦溢满粮仓，秋意渐浓。', summary: '昼夜再平分，凉燥加重。平衡阴阳，润燥养肺。', tag: '风吹麦浪', emoji: '🍁', poem: '秋分天气白云多，处处欢歌庆收获。', yi: ['平衡饮食', '适度运动', '防秋燥'] },
  hanlu: { id: 'hanlu', order: 17, season: 'autumn', title: '寒露', en: 'Hanlu', date: '10月8日 - 9日', dateRange: '10月8日—10月23日', desc: '露气寒冷，将凝结也。鸿雁来宾，菊有黄华，气温更低，露水带寒，深秋的萧瑟与清美并存。', summary: '露气寒冷，将凝为霜。防寒保暖，养阴防燥。', tag: '寒露凝菊', emoji: '🌼', poem: '寒露惊秋晚，朝看菊渐黄。', yi: ['足部保暖', '食温补', '赏菊登高'] },
  shuangjiang: { id: 'shuangjiang', order: 18, season: 'autumn', title: '霜降', en: 'Shuangjiang', date: '10月23日 - 24日', dateRange: '10月24日—11月7日', desc: '霜降是秋季的最后一个节气。天气渐冷，大地开始产生初霜，红叶转红，自然界呈现一片深秋凝重而凄美的质感。', summary: '气肃而凝，霜始降。温补脾胃，为入冬蓄力。', tag: '初霜凝枫', emoji: '🍁', poem: '霜降红枫醉，秋深万物静。', yi: ['防寒保暖', '食温补', '适度进补'] },
  lidong: { id: 'lidong', order: 19, season: 'winter', title: '立冬', en: 'Lidong', date: '11月7日 - 8日', dateRange: '11月8日—11月21日', desc: '立冬宣告冬季的正式开始。冬者，终也，万物皆收藏也。草木闭藏，大雁南迁，自然界的生命开始转入静默蓄能。', summary: '冬始立，阳气内藏。养肾防寒，早卧晚起。', tag: '冬之始序', emoji: '🌬️', poem: '冻笔新诗懒写，寒炉美酒时温。', yi: ['早卧晚起', '食温补', '护好腰背'] },
  xiaoxue: { id: 'xiaoxue', order: 20, season: 'winter', title: '小雪', en: 'Xiaoxue', date: '11月22日 - 23日', dateRange: '11月22日—12月6日', desc: '虹藏不见，天气上升地气下降，闭塞而成冬。雪未盛而寒意已生，天地渐入封藏。', summary: '寒气未盛，雪意已生。温肾助阳，防抑郁与感冒。', tag: '雪意初生', emoji: '🌨️', poem: '花雪随风不厌看，更多还肯失林峦。', yi: ['添衣保暖', '晒太阳', '食温热'] },
  daxue: { id: 'daxue', order: 21, season: 'winter', title: '大雪', en: 'Daxue', date: '12月6日 - 8日', dateRange: '12月7日—12月21日', desc: '大雪纷飞，红墙白雪。雪落故宫，积雪逐渐增加，梅花傲雪绽放。暖黄灯笼在静谧雪夜里传递无限温情。', summary: '雪盛天寒，闭藏为主。温阳散寒，护心脑血管。', tag: '雪落红墙', emoji: '❄️', poem: '忽如一夜春风来，千树万树梨花开。', yi: ['防寒保暖', '适度进补', '室内通风'] },
  dongzhi: { id: 'dongzhi', order: 22, season: 'winter', title: '冬至', en: 'Dongzhi', date: '12月21日 - 23日', dateRange: '12月22日—1月5日', desc: '冬至日，北半球夜最长、日最短。自此进入“数九寒天”，民间素有吃水饺、吃汤圆的习俗以祛寒御寒。', summary: '阴极阳生，一阳来复。养藏之中寓升发，宜团圆进补。', tag: '极夜封雪', emoji: '🥟', poem: '冬至阳生春又来，饺子热气融寒埃。', yi: ['食汤圆饺子', '早卧晚起', '温养阳气'] },
  xiaohan: { id: 'xiaohan', order: 23, season: 'winter', title: '小寒', en: 'Xiaohan', date: '1月5日 - 7日', dateRange: '1月6日—1月19日', desc: '小寒标志着季冬时节的开始。隆冬刺骨，冰雪厚积，然而傲雪寒梅却已在寒风中独自绽放，传递春天的信息。', summary: '寒气渐盛，岁末岁初。温肾助阳，防风寒与情绪低靡。', tag: '极寒凝冰', emoji: '🌺', poem: '小寒梅香溢，凌寒独自开。', yi: ['头足保暖', '食温补', '适度运动'] },
  dahan: { id: 'dahan', order: 24, season: 'winter', title: '大寒', en: 'Dahan', date: '1月20日 - 21日', dateRange: '1月20日—2月3日', desc: '大寒者，寒气之逆极也，岁寒之尾。鸡始乳，水泽腹坚，寒到极致而春信将至，冬去春来。', summary: '岁寒之极，冬去春来。藏精养阳，为立春升发蓄势。', tag: '岁寒之极', emoji: '🧊', poem: '大寒宜近火，无事莫开门。', yi: ['温养为主', '食温补', '准备迎春'] },
}

/** 按节气序号 1–24 排序的数组，供轮盘 v-for 与顺序遍历 */
export const solarTermsList: SolarTermData[] = (Object.values(solarTermsData) as SolarTermData[])
  .slice()
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

/** 节气起始日 [month, day]，用于定位当令节气（移植自项目一 getCurrentTerm） */
const TERM_START_MD: Record<TermKey, [number, number]> = {
  lichun: [2, 4], yushui: [2, 19], jingzhe: [3, 6], chunfen: [3, 21],
  qingming: [4, 5], guyu: [4, 20], lixia: [5, 6], xiaoman: [5, 21],
  mangzhong: [6, 6], xiazhi: [6, 21], xiaoshu: [7, 7], dashu: [7, 23],
  liqiu: [8, 8], chushu: [8, 23], bailu: [9, 8], qiufen: [9, 23],
  hanlu: [10, 8], shuangjiang: [10, 24], lidong: [11, 8], xiaoxue: [11, 22],
  daxue: [12, 7], dongzhi: [12, 22], xiaohan: [1, 6], dahan: [1, 20],
}

/** 返回当前日期所处的节气 id（基于公历近似区间） */
export function getCurrentTermKey(now: Date = new Date()): TermKey {
  const md = (now.getMonth() + 1) * 100 + now.getDate()
  // 按起始日倒序匹配：找到 <= 当前日期的最近起始点
  const points = (Object.entries(TERM_START_MD) as [TermKey, [number, number]][])
    .map(([id, [m, d]]) => ({ id, md: m * 100 + d }))
    .sort((a, b) => a.md - b.md)
  let current: TermKey = 'dahan' // 1月初属上一年大寒
  for (const p of points) {
    if (md >= p.md) current = p.id
  }
  return current
}

/** 通过 id 取节气数据（带轮盘字段） */
export function getTermDataById(id: TermKey): SolarTermData {
  return solarTermsData[id]
}

export type AtmosphereKind = 'cloud' | 'rain' | 'snow' | 'star' | 'petal' | 'leaf' | 'sun' | 'mist'

/** 每个节气对应的飘洒氛围（可多种叠加），移植自项目一 24 Solar Terms */
const atmosphereMap: Record<TermKey, AtmosphereKind[]> = {
  lichun: ['petal', 'cloud'],
  yushui: ['rain', 'cloud'],
  jingzhe: ['petal', 'cloud'],
  chunfen: ['petal', 'sun'],
  qingming: ['rain', 'petal', 'mist'],
  guyu: ['rain', 'cloud'],
  lixia: ['sun', 'cloud'],
  xiaoman: ['sun', 'cloud'],
  mangzhong: ['sun', 'cloud'],
  xiazhi: ['sun', 'star'],
  xiaoshu: ['sun', 'cloud'],
  dashu: ['sun', 'cloud'],
  liqiu: ['leaf', 'cloud'],
  chushu: ['leaf', 'mist'],
  bailu: ['mist', 'cloud'],
  qiufen: ['leaf', 'star'],
  hanlu: ['mist', 'cloud'],
  shuangjiang: ['mist', 'snow'],
  lidong: ['snow', 'mist'],
  xiaoxue: ['snow', 'cloud'],
  daxue: ['snow', 'cloud'],
  dongzhi: ['snow', 'star'],
  xiaohan: ['snow', 'mist'],
  dahan: ['snow', 'star'],
}

const SEASON_ATMOSPHERE: Record<Season, AtmosphereKind[]> = {
  spring: ['petal', 'cloud'],
  summer: ['sun', 'cloud'],
  autumn: ['leaf', 'mist'],
  winter: ['snow', 'star'],
}

/** 取某节气的氛围粒子种类，缺失时按季节兜底 */
export function getAtmosphereForTerm(id: TermKey): AtmosphereKind[] {
  if (atmosphereMap[id]) return atmosphereMap[id]
  const season = solarTermsData[id]?.season ?? 'spring'
  return SEASON_ATMOSPHERE[season]
}

export interface TermCountdown {
  /** 距该节气起始日还有多少天（>0 未到，0 当天，<0 已过 / 正当时令） */
  days: number
  /** 该节气起始日期对象 */
  date: Date
  /** 是否正处于该节气时令内（已开始但未到下一节气） */
  current: boolean
}

/**
 * 从 from（默认今天）算到指定节气起始日的天数。
 * 若起始日已过，则顺延到明年的同一节气，保证 days >= 0；
 * 并标记 current（today 正落在该节气时令区间内）。
 */
export function getDaysToTerm(id: TermKey, from: Date = new Date()): TermCountdown {
  const [m, d] = TERM_START_MD[id]
  const startThisDay = new Date(from.getFullYear(), m - 1, d)
  // 归零时分，按整日计算
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())

  let target = startThisDay
  if (startThisDay.getTime() < today.getTime()) {
    target = new Date(from.getFullYear() + 1, m - 1, d)
  }
  const days = Math.round((target.getTime() - today.getTime()) / 86400000)
  return { days, date: target, current: getCurrentTermKey(from) === id }
}

/**
 * 节气养生详情（拼音/五行/三候/宜忌/饮食/运动/情志），迁移自项目一 24 Solar Terms。
 * 在模块加载时合并进 solarTermsData，供详情弹层使用。
 */
type TermRich = Required<Pick<SolarTermData, 'pinyin' | 'element' | 'sanhou' | 'ji' | 'diet' | 'exercise' | 'mood'>>
const termRichData: Record<TermKey, TermRich> = {
  lichun: { pinyin: 'Lì Chūn', element: '木', sanhou: ['东风解冻', '蛰虫始振', '鱼陟负冰'], ji: ['大怒伤肝', '过食生冷', '久坐不动'], diet: ['韭菜、菠菜、芽菜等升发之品', '山药、红枣、小米粥温养脾胃', '适量葱姜，助阳散寒', '少食过酸，以免收敛阳气'], exercise: ['散步、慢跑，舒展筋骨', '八段锦「调理脾胃须单举」', '太极拳起势，缓慢调息', '忌大汗淋漓，以微汗为宜'], mood: ['保持心情舒畅，勿郁勿怒', '可听舒缓音乐，助肝气条达', '与亲友小聚，聊以遣怀', '新岁伊始，宜制定温和的生活节律'] },
  yushui: { pinyin: 'Yǔ Shuǐ', element: '木', sanhou: ['獭祭鱼', '鸿雁来', '草木萌动'], ji: ['淋雨受寒', '过食肥甘', '情绪抑郁'], diet: ['薏米、赤小豆、冬瓜利湿', '生姜、陈皮温中化湿', '蜂蜜水润燥，适量即可', '少油腻，减轻脾胃负担'], exercise: ['室内拉伸、瑜伽', '雨中不宜户外剧烈运动', '按摩足三里、丰隆穴', '关节旧伤者注意保暖'], mood: ['雨日易生惆怅，宜主动调节', '读书、习字，静心安神', '避免久处潮湿阴冷环境', '以温和心态迎接春忙'] },
  jingzhe: { pinyin: 'Jīng Zhé', element: '木', sanhou: ['桃始华', '仓庚鸣', '鹰化为鸠'], ji: ['熬夜耗阴', '过食辛辣', '情绪激动'], diet: ['梨、银耳润肺防燥', '芹菜、菊花茶清肝火', '少食羊肉、辣椒等发物', '可食春笋，但需充分烹煮'], exercise: ['快走、骑行，增强代谢', '五禽戏「鹿抵」舒展颈肩', '避免在风口处锻炼', '运动后及时添衣'], mood: ['春阳升发，宜积极规划', '控制急躁，以和为贵', '可踏青赏桃，怡情养性', '减少无谓争执，护肝气'] },
  chunfen: { pinyin: 'Chūn Fēn', element: '木', sanhou: ['玄鸟至', '雷乃发声', '始电'], ji: ['过补上火', '过度悲伤', '久坐伤气'], diet: ['当季蔬菜，如豌豆、荠菜', '枸杞、菊花平肝明目', '饮食寒热适中，勿偏', '可食春饼，但少裹厚油'], exercise: ['放风筝、踏青，舒展身心', '太极、气功，调和阴阳', '不宜运动过猛', '可做眼保健操，养肝明目'], mood: ['春分平衡，宜反思生活节奏', '与自然同频，减少焦虑', '记录春日见闻，培养静观', '家庭团聚，共享时令之味'] },
  qingming: { pinyin: 'Qīng Míng', element: '木', sanhou: ['桐始华', '田鼠化为鴽', '虹始见'], ji: ['过度悲思', '暴饮暴食', '花粉过敏忽视'], diet: ['青团、艾草制品适量', '螺蛳、河蚌需彻底煮熟', '多食绿叶菜，清利头目', '过敏者慎食发物'], exercise: ['缓坡徒步，呼吸清气', '扫墓步行，不宜过疲', '过敏人群减少风大时外出', '可做深呼吸，宽胸理气'], mood: ['追思先人，亦需节哀', '将思念化为善待当下', '与亲友同行，互予支持', '雨晴之后，宜晒衣晒被，扫浊扬清'] },
  guyu: { pinyin: 'Gǔ Yǔ', element: '木', sanhou: ['萍始生', '鸣鸠拂其羽', '戴胜降于桑'], ji: ['过食寒凉', '淋雨贪凉', '情绪烦闷'], diet: ['谷雨茶，清头目', '香椿、豆芽应季而食', '茯苓、莲子健脾', '少冷饮，护脾胃阳气'], exercise: ['晨间散步，吸收清气', '游泳、慢跑适度进行', '关节注意防湿', '可做扩胸运动，利肺气'], mood: ['春将尽，宜总结与展望', '品茶静读，收摄心神', '减少无谓攀比，守一份清明', '准备迎接夏季，心态从容过渡'] },
  lixia: { pinyin: 'Lì Xià', element: '火', sanhou: ['蝼蝈鸣', '蚯蚓出', '王瓜生'], ji: ['正午暴晒', '过食冰冷', '熬夜伤神'], diet: ['莲子、百合养心安神', '苦瓜、黄瓜清热', '适量酸味，如番茄、乌梅', '少肥甘厚味，防中焦壅滞'], exercise: ['清晨、傍晚散步', '游泳、水中运动尤佳', '避免正午高强度', '可做静坐冥想，养心神'], mood: ['夏气主长，宜开朗外向', '控制烦躁，以静制动', '听琴、观荷，清心降火', '建立规律午休，恢复精力'] },
  xiaoman: { pinyin: 'Xiǎo Mǎn', element: '火', sanhou: ['苦菜秀', '靡草死', '麦秋至'], ji: ['贪凉伤阳', '过食辛辣', '情绪暴躁'], diet: ['绿豆、冬瓜消暑', '苦菜、苦瓜清心', '薏米祛湿，可煮粥', '忌过食冰品，伤脾阳'], exercise: ['太极拳、八段锦', '室内瑜伽、拉伸', '避免在湿热中剧烈运动', '运动后及时擦干，防湿邪'], mood: ['小满忌满，宜留余地', '知足常乐，减少焦虑', '关注皮肤与情绪关联', '以温和之心待人待己'] },
  mangzhong: { pinyin: 'Máng Zhǒng', element: '火', sanhou: ['螳螂生', '鵙始鸣', '反舌无声'], ji: ['过度贪凉', '空腹饮冷', '劳累过度'], diet: ['青梅、杨梅生津', '番茄、西瓜适量', '姜枣茶护脾阳', '饮食洁净，防肠胃病'], exercise: ['早晚散步，避正午', '轻量有氧，勿大汗', '颈部、肩部拉伸，缓解伏案疲劳', '可做腹式呼吸，调息降暑'], mood: ['农忙亦需忙里偷闲', '以节奏感代替焦虑', '与友人小酌话桑麻，疏解压力', '保持耐心，不急于求成'] },
  xiazhi: { pinyin: 'Xià Zhì', element: '火', sanhou: ['鹿角解', '蝉始鸣', '半夏生'], ji: ['长时间空调直吹', '过食寒凉', '情绪过激'], diet: ['面条、馄饨等温软主食', '鸭肉、冬瓜清补', '姜茶、陈皮水护中焦', '少冰饮，防「假暑真寒」'], exercise: ['游泳、水中漫步', '清晨太极、气功', '避免烈日下长跑', '可做眼目放松，防夏困'], mood: ['夏至一阴生，宜内省静养', '减少争执，以柔克刚', '听流水、观云，养心神', '记录长日里的片刻清凉'] },
  xiaoshu: { pinyin: 'Xiǎo Shǔ', element: '火', sanhou: ['温风至', '蟋蟀居宇', '鹰始鸷'], ji: ['空调过低', '过食油腻', '心火过旺'], diet: ['新米、新麦，健脾养胃', '莲藕、菱角清暑', '绿豆汤、酸梅汤适量', '少炸少烤，减轻内热'], exercise: ['早晚游泳、散步', '室内拉伸、普拉提', '避免在密闭高温中运动', '按摩内关、神门，宁心安神'], mood: ['小暑易烦，宜静养', '减少信息过载，留白给身心', '以书、画、茶消夏', '对家人多一分耐心'] },
  dashu: { pinyin: 'Dà Shǔ', element: '火', sanhou: ['腐草为萤', '土润溽暑', '大雨时行'], ji: ['贪凉卧湿', '过食冰品', '烈日下劳作'], diet: ['西瓜、哈密瓜生津（适量）', '荷叶、薄荷清暑', '山药、莲子益气', '忌过食生冷，伤脾胃'], exercise: ['清晨、傍晚轻度运动', '水中运动最佳', '避免在湿热中长时间户外', '可做静坐调息，降心火'], mood: ['大暑宜「心静自然凉」', '减少不必要的出行与争执', '以清凉之物养心：竹、荷、茶', '关注老人小孩防暑安全'] },
  liqiu: { pinyin: 'Lì Qiū', element: '金', sanhou: ['凉风至', '白露降', '寒蝉鸣'], ji: ['过早厚补', '悲秋伤肺', '过食辛辣'], diet: ['梨、百合、银耳润肺', '芝麻、蜂蜜润燥', '少辛增酸，如葡萄、苹果', '贴秋膘宜清补，勿骤进'], exercise: ['登山、慢跑，收敛阳气', '扩胸运动，养肺', '避免在干燥风口久站', '可做呼吸吐纳，深吸慢呼'], mood: ['秋主收，宜整理心绪', '减少无谓消耗，聚焦要事', '赏云观叶，培养静观', '以温和方式告别盛夏'] },
  chushu: { pinyin: 'Chǔ Shǔ', element: '金', sanhou: ['鹰乃祭鸟', '天地始肃', '禾乃登'], ji: ['过食辛辣', '熬夜伤阴', '盲目进补'], diet: ['鸭肉、莲藕滋阴', '银耳羹、百合粥', '少姜蒜，多温润', '饮水足量，以润为先'], exercise: ['散步、慢跑，微汗即可', '瑜伽、拉伸，放松筋络', '避免在干燥环境中剧烈运动', '可做「叩齿咽津」，生津润燥'], mood: ['处暑转凉，宜调整期待', '减少焦虑，接受季节更替', '以阅读、习字养静', '与亲友分享时令之味'] },
  bailu: { pinyin: 'Bái Lù', element: '金', sanhou: ['鸿雁来', '玄鸟归', '群鸟养羞'], ji: ['赤膊贪凉', '过食生冷', '悲忧伤肺'], diet: ['龙眼、番薯温补（适量）', '梨、柿子润肺（勿空腹）', '温粥、热汤护胃', '少海鲜发物，防过敏'], exercise: ['晨跑、快走，避露湿', '太极、气功，调息养肺', '避免大汗伤津', '可做颈部拉伸，利咽护嗓'], mood: ['白露凝霜意，宜内省', '减少感怀过度，以行动代替空叹', '赏月听虫，怡情不伤', '为深秋储备温和的生活节律'] },
  qiufen: { pinyin: 'Qiū Fēn', element: '金', sanhou: ['雷始收声', '蛰虫坯户', '水始涸'], ji: ['过食寒凉', '过度悲伤', '盲目贴膘'], diet: ['芝麻、核桃、蜂蜜', '山药、莲子健脾', '秋蟹宜配姜醋，适量', '少辛多酸，收敛肺气'], exercise: ['登山、骑行，赏秋光', '八段锦「双手托天理三焦」', '避免在风口久立', '可做扩胸、深呼吸，养肺'], mood: ['秋分平衡，宜反思与收束', '减少情绪波动，以和为贵', '与亲友共赏秋景', '记录收获，亦接受失落'] },
  hanlu: { pinyin: 'Hán Lù', element: '金', sanhou: ['鸿雁来宾', '雀入大水为蛤', '菊有黄华'], ji: ['过早露体', '过食生冷', '熬夜伤阴'], diet: ['山药、莲子、百合', '温热的汤羹、粥品', '适量坚果，润燥', '少饮冰饮，护脾胃'], exercise: ['登高、慢跑，微温身体', '太极、散步，不宜大汗', '注意关节保暖', '可做足部按摩，引火下行'], mood: ['寒露宜温养性情', '减少冷漠与疏离', '以菊、茶、书养静', '关注长辈防寒，传递暖意'] },
  shuangjiang: { pinyin: 'Shuāng Jiàng', element: '金', sanhou: ['豺乃祭兽', '草木黄落', '蛰虫咸俯'], ji: ['过食生冷', '盲目大补', '悲秋过度'], diet: ['牛肉、羊肉温补（适量）', '萝卜、白菜、柿子', '姜枣茶、桂圆汤', '少油腻，防中焦壅滞'], exercise: ['快走、慢跑，温阳', '室内拉伸、瑜伽', '避免在霜晨剧烈运动', '可做腰背部保健，护肾阳'], mood: ['霜降收束，宜总结一年', '减少抱怨，以温养人', '赏红叶，感受生命节律', '为冬藏做好心理过渡'] },
  lidong: { pinyin: 'Lì Dōng', element: '水', sanhou: ['水始冰', '地始冻', '雉入大水为蜃'], ji: ['过食生冷', '大汗伤阳', '熬夜耗精'], diet: ['羊肉、牛肉、鸡肉温补', '黑豆、核桃、栗子养肾', '热粥、热汤护胃', '少咸多苦，如苦瓜（适量）'], exercise: ['室内运动、八段锦', '日光下散步，避大风', '避免清晨霜冻中长跑', '可做腰眼搓热，温肾阳'], mood: ['冬主藏，宜静养少扰', '减少无谓社交消耗', '以书、茶、炉边话养神', '建立温暖的家庭节律'] },
  xiaoxue: { pinyin: 'Xiǎo Xuě', element: '水', sanhou: ['虹藏不见', '天气上升地气下降', '闭塞而成冬'], ji: ['久坐不动', '过食寒凉', '情绪封闭'], diet: ['羊肉汤、牛肉锅（适量）', '黑芝麻、枸杞、红枣', '温热的粥与汤羹', '少饮冰饮，护脾肾'], exercise: ['室内健身、瑜伽', '阳光充足时户外散步', '避免在冰雪路面剧烈运动', '可做关节热身，防损伤'], mood: ['小雪宜向光而行', '主动联络亲友，防冬日郁气', '赏雪拍照，发现季节之美', '以温和目标代替完美主义'] },
  daxue: { pinyin: 'Dà Xuě', element: '水', sanhou: ['鹖鴠不鸣', '虎始交', '荔挺出'], ji: ['晨起猛起', '过食咸寒', '情绪过激'], diet: ['温补汤锅，配蔬菜平衡', '桂圆、生姜、肉桂（适量）', '热粥、热奶护胃', '少酒助兴，勿过量'], exercise: ['室内有氧、力量训练', '雪后慢行，防滑防摔', '避免在严寒中长时间户外', '可做头面按摩，促循环'], mood: ['大雪宜守静', '减少无谓争执，护阳气', '围炉读书，滋养亲密关系', '关注长辈防寒与防滑'] },
  dongzhi: { pinyin: 'Dōng Zhì', element: '水', sanhou: ['蚯蚓结', '麋角解', '水泉动'], ji: ['过食寒凉', '熬夜伤精', '情绪过度'], diet: ['饺子、汤圆应节而食', '羊肉、当归炖汤（适量）', '黑芝麻、核桃、栗子', '少过咸，护肾水'], exercise: ['室内太极、八段锦', '日光下缓步，吸收阳气', '避免大汗，以微温为宜', '可做足底按摩，引阳归根'], mood: ['冬至大如年，宜团圆', '在团聚中修复关系', '一阳初生，宜温和展望', '减少自我苛责，以养为重'] },
  xiaohan: { pinyin: 'Xiǎo Hán', element: '水', sanhou: ['雁北乡', '鹊始巢', '雉始雊'], ji: ['过食生冷', '久坐伤阳', '独自闷坐'], diet: ['腊八粥、八宝饭（适量）', '羊肉、鸡肉、牛肉', '姜茶、红糖水驱寒', '少过咸，防水肿'], exercise: ['室内健身、拉伸', '阳光好时户外慢走', '避免在严寒风口锻炼', '可做搓手、搓耳，促循环'], mood: ['小寒宜蓄力', '为新年做温和规划', '与友人小聚，驱散寒意', '以耐心代替急躁'] },
  dahan: { pinyin: 'Dà Hán', element: '水', sanhou: ['鸡始乳', '征鸟厉疾', '水泽腹坚'], ji: ['过食燥热', '情绪急躁', '盲目减肥'], diet: ['温补汤品，配时令蔬菜', '糯米饭、八宝粥（适量）', '坚果、黑芝麻、核桃', '少过辛辣，防内燥'], exercise: ['室内运动为主', '避免在冰面、雪坡冒险', '可做全身热身，防僵硬', '以静功、呼吸法收摄心神'], mood: ['大寒将尽，宜总结与展望', '清理旧物，迎接新春', '以温和之心告别寒冬', '在静养中感受一阳将生的希望'] },
}

// 合并养生详情到主数据表
for (const key of Object.keys(solarTermsData) as TermKey[]) {
  Object.assign(solarTermsData[key], termRichData[key])
}

export const adviceLabels = {
  diet: { title: '饮食调养', icon: '膳', desc: '顺应节气择食，调和脾胃' },
  exercise: { title: '运动导引', icon: '动', desc: '动静相宜，气血流通' },
  mood: { title: '情志养生', icon: '心', desc: '调神养性，顺应天时' },
} as const

export type AdviceType = keyof typeof adviceLabels

export const timelineGroups = [
  {
    season: 'spring' as Season,
    title: '春生 · SPRING',
    range: 'Lichun - Guyu',
    borderClass: 'border-emerald-500',
    hoverClass: 'hover:border-emerald-500 group-hover:text-emerald-500',
    terms: [
      { id: 'lichun' as TermKey, name: '立春', date: '2.3 - 2.5' },
      { id: 'yushui' as TermKey, name: '雨水', date: '2.18 - 2.20', badge: '彩蛋' },
      { id: 'jingzhe' as TermKey, name: '惊蛰', date: '3.5 - 3.7', badge: '雷声' },
      { id: 'qingming' as TermKey, name: '清明', date: '4.4 - 4.6', badge: '微风雨' },
    ],
  },
  {
    season: 'summer' as Season,
    title: '夏长 · SUMMER',
    range: 'Lixia - Dashu',
    borderClass: 'border-cyan-500',
    hoverClass: 'hover:border-cyan-500 group-hover:text-cyan-500',
    terms: [
      { id: 'lixia' as TermKey, name: '立夏', date: '5.5 - 5.7' },
      { id: 'xiaoman' as TermKey, name: '小满', date: '5.20 - 5.22', badge: '灌浆' },
      { id: 'xiazhi' as TermKey, name: '夏至', date: '6.21 - 6.22', badge: '夜萤' },
      { id: 'dashu' as TermKey, name: '大暑', date: '7.22 - 7.24' },
    ],
  },
  {
    season: 'autumn' as Season,
    title: '秋收 · AUTUMN',
    range: 'Liqiu - Shuangjiang',
    borderClass: 'border-amber-500',
    hoverClass: 'hover:border-amber-500 group-hover:text-amber-500',
    terms: [
      { id: 'liqiu' as TermKey, name: '立秋', date: '8.7 - 8.9' },
      { id: 'bailu' as TermKey, name: '白露', date: '9.7 - 9.9' },
      { id: 'qiufen' as TermKey, name: '秋分', date: '9.22 - 9.24', badge: '金浪' },
      { id: 'shuangjiang' as TermKey, name: '霜降', date: '10.23 - 10.24' },
    ],
  },
  {
    season: 'winter' as Season,
    title: '冬藏 · WINTER',
    range: 'Lidong - Daxue',
    borderClass: 'border-slate-500',
    hoverClass: 'hover:border-white/30 group-hover:text-theme-title',
    terms: [
      { id: 'lidong' as TermKey, name: '立冬', date: '11.7 - 11.8' },
      { id: 'dongzhi' as TermKey, name: '冬至', date: '12.21 - 12.23', badge: '饺子' },
      { id: 'xiaohan' as TermKey, name: '小寒', date: '1.5 - 1.7' },
      { id: 'daxue' as TermKey, name: '大雪', date: '12.6 - 12.8', badge: '红梅' },
    ],
  },
]

export const poemCards = [
  {
    title: '清明',
    author: '唐 · 杜牧',
    accentClass: 'text-emerald-500',
    borderClass: 'border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-500',
    lines: ['清明时节雨纷纷，', '路上行人欲断魂。', '借问酒家何处有，', '牧童遥指杏花村。'],
    text: '清明时节雨纷纷，路上行人欲断魂。借问酒家何处有，牧童遥指杏花村。',
  },
  {
    title: '村居',
    author: '清 · 高鼎',
    accentClass: 'text-cyan-500',
    borderClass: 'border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-500',
    lines: ['草长莺飞二月天，', '拂堤杨柳醉春烟。', '儿童散学归来早，', '忙趁东风放纸鸢。'],
    text: '草长莺飞二月天，拂堤杨柳醉春烟。儿童散学归来早，忙趁东风放纸鸢。',
  },
  {
    title: '山行',
    author: '唐 · 杜牧',
    accentClass: 'text-amber-500',
    borderClass: 'border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-500',
    lines: ['远上寒山石径斜，', '白云生处有人家。', '停车坐爱枫林晚，', '霜叶红于二月花。'],
    text: '远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。',
  },
  {
    title: '江雪',
    author: '唐 · 柳宗元',
    accentClass: 'text-stone-400',
    borderClass: 'border-white/20 hover:bg-theme-box hover:text-theme-title',
    lines: ['千山鸟飞绝，', '万径人踪灭。', '孤舟蓑笠翁，', '独钓寒江雪。'],
    text: '千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',
  },
]

export function resolveSandboxMode(mode: string) {
  if (mode in SEASON_TO_SANDBOX) {
    const season = mode as Season
    return { sandbox: SEASON_TO_SANDBOX[season], termKey: SEASON_TO_TERM[season] }
  }
  if (mode in TERM_TO_SANDBOX) {
    const termKey = mode as TermKey
    return { sandbox: TERM_TO_SANDBOX[termKey], termKey }
  }
  return { sandbox: 'qingming' as SandboxMode, termKey: 'qingming' as TermKey }
}
