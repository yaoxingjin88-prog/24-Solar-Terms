export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type SandboxMode = 'qingming' | 'xiazhi' | 'qiufen' | 'daxue'
export type TermKey =
  | 'lichun' | 'yushui' | 'jingzhe' | 'chunfen' | 'qingming' | 'guyu'
  | 'lixia' | 'xiaoman' | 'mangzhong' | 'xiazhi' | 'xiaoshu' | 'dashu'
  | 'liqiu' | 'chushu' | 'bailu' | 'qiufen' | 'hanlu' | 'shuangjiang'
  | 'lidong' | 'xiaoxue' | 'daxue' | 'dongzhi' | 'xiaohan' | 'dahan'

export interface SolarTermData {
  /** 用于轮盘 v-for 的稳定 id（= solarTermsData 的 key） */
  id?: TermKey
  title: string
  en: string
  date: string
  desc: string
  tag: string
  emoji: string
  poem: string
  /** 节气序号 1–24，供轮盘排序与「第 N 节气」展示 */
  order?: number
  /** 所属季节，驱动轮盘随季节变色与全站联动 */
  season?: Season
  /** 完整日期区间（如「2月3日—2月18日」），轮盘悬停卡用 */
  dateRange?: string
  /** 一句话养生摘要，轮盘悬停卡用 */
  summary?: string
  /** 拼音，如 'Qīng Míng' */
  pinyin?: string
  /** 五行，如 '木' */
  element?: string
  /** 三候物候，3 条 */
  sanhou?: [string, string, string]
  /** 宜做事项，来自项目一养生数据 */
  yi?: string[]
  /** 忌做事项 */
  ji?: string[]
  /** 饮食调养建议 */
  diet?: string[]
  /** 运动导引建议 */
  exercise?: string[]
  /** 情志养生建议 */
  mood?: string[]
}

export interface AlertState {
  visible: boolean
  title: string
  message: string
  emoji: string
}

export interface InkRipple {
  id: number
  left: number
  top: number
  color: string
}

export interface TimelineTerm {
  id: TermKey
  name: string
  date: string
  badge?: string
}

export interface TimelineGroup {
  season: Season
  title: string
  range: string
  borderClass: string
  hoverClass: string
  terms: TimelineTerm[]
}

export interface PoemCard {
  title: string
  author: string
  accentClass: string
  borderClass: string
  lines: string[]
  text: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'assistant-loading' | 'assistant-error'
  text: string
}
