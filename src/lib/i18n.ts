export type Lang = 'en' | 'zh';
export const LANGS: Lang[] = ['en', 'zh'];
export type L10n = { en?: string; zh?: string } | string | undefined | null;

/** Pick the string for a language; fall back to the other language if missing. */
export function t(v: L10n, lang: Lang): string {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  const primary = (v[lang] ?? '').toString().trim();
  if (primary) return primary;
  const other = lang === 'en' ? 'zh' : 'en';
  return (v[other] ?? '').toString().trim();
}
/** True if a localized value has any content. */
export function has(v: L10n): boolean {
  return t(v, 'en') !== '';
}

/** Build a localized path. path is the English path, e.g. "/about/". */
export function lp(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : '/' + path;
  return lang === 'en' ? clean : '/zh' + clean;
}
/** Strip language prefix from a pathname. */
export function basePath(pathname: string): string {
  return pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
}

export const ui = {
  nav_home: { en: 'Home', zh: '首页' },
  nav_about: { en: 'About Us', zh: '关于我们' },
  nav_leadership: { en: 'Leadership', zh: '理事会' },
  nav_events: { en: 'Events', zh: '校友活动' },
  nav_qunxian: { en: 'Qunxian Forum', zh: '群贤会' },
  nav_join: { en: 'Join Us', zh: '加入我们' },
  nav_contact: { en: 'Contact', zh: '联系我们' },
  switch_lang: { en: '中文', zh: 'English' },
  switch_lang_label: { en: 'Switch to Chinese', zh: '切换到英文' },
  menu: { en: 'Menu', zh: '菜单' },
  skip: { en: 'Skip to main content', zh: '跳到主要内容' },
  topbar: { en: 'A U.S. registered nonprofit organization', zh: '美国注册非营利组织' },

  hero_cta_events: { en: 'Upcoming Events', zh: '近期活动' },
  hero_cta_join: { en: 'Join the Association', zh: '加入校友会' },
  about_heading: { en: 'About the Association', zh: '关于校友会' },
  learn_more: { en: 'Learn more about us', zh: '了解更多' },
  mission_heading: { en: 'Our Mission', zh: '我们的使命' },
  latest_events: { en: 'Latest Events', zh: '最新活动' },
  all_events: { en: 'View all events', zh: '查看全部活动' },
  qunxian_next: { en: 'Upcoming Lecture', zh: '下一讲' },
  qunxian_explore: { en: 'Explore the Qunxian Forum', zh: '了解群贤会' },
  join_heading: { en: 'Join Us', zh: '加入我们' },
  join_text: {
    en: 'Xiamen University alumni in the Bay Area are warmly welcome to join the association, attend our programs, and volunteer.',
    zh: '诚挚欢迎湾区的厦门大学校友加入校友会、参加活动并成为志愿者。',
  },
  join_cta: { en: 'How to join', zh: '加入方式' },
  contact_heading: { en: 'Contact Us', zh: '联系我们' },
  contact_text: {
    en: 'Questions about membership, events, or partnerships? We would be glad to hear from you.',
    zh: '关于入会、活动或合作的任何问题，欢迎与我们联系。',
  },
  contact_cta: { en: 'Contact information', zh: '联系方式' },

  // About
  about_title: { en: 'About Us', zh: '关于我们' },
  about_lead: {
    en: 'A nonprofit community connecting Xiamen University alumni in the San Francisco Bay Area.',
    zh: '联结旧金山湾区厦门大学校友的非营利社区。',
  },
  overview: { en: 'Who We Are', zh: '校友会简介' },
  nonprofit_status: { en: 'Nonprofit Status', zh: '非营利组织身份' },
  state_of_incorporation: { en: 'State of incorporation', zh: '注册州' },
  tax_status: { en: 'Federal tax-exempt status', zh: '联邦免税身份' },
  ein: { en: 'EIN', zh: '联邦雇主识别号 (EIN)' },
  legal_name: { en: 'Legal name', zh: '法定英文名称' },
  chinese_name: { en: 'Chinese name', zh: '中文名称' },
  service_area: { en: 'Service area', zh: '服务地区' },
  official_website: { en: 'Official website', zh: '官方网站' },
  mission_statement: { en: 'Mission Statement', zh: '使命宣言' },
  history: { en: 'Our History', zh: '发展历史' },
  functions: { en: 'What We Do', zh: '主要职能' },
  university: { en: 'Xiamen University', zh: '关于厦门大学' },
  network: { en: 'Our Alumni Network', zh: '与母校及全球校友网络' },

  // Leadership
  leadership_title: { en: 'Leadership', zh: '理事会' },
  leadership_lead: {
    en: 'The association is led by a volunteer board elected by its members.',
    zh: '校友会由志愿服务的理事会负责运营。',
  },
  current_board: { en: 'Current Board', zh: '现任理事会' },
  past_boards: { en: 'Past Boards', zh: '历届理事会' },
  term: { en: 'Term', zh: '任期' },
  class_of: { en: 'Entered XMU', zh: '入学年份' },
  role_president: { en: 'President', zh: '会长' },
  'role_vice-president': { en: 'Vice President', zh: '副会长' },
  role_secretary: { en: 'Secretary', zh: '秘书' },
  role_treasurer: { en: 'Treasurer', zh: '财务' },
  role_director: { en: 'Director', zh: '理事' },
  role_other: { en: 'Board Member', zh: '理事会成员' },

  // Events
  events_title: { en: 'Events', zh: '校友活动' },
  events_lead: {
    en: 'Lectures, gatherings, and volunteer activities for Xiamen University alumni and friends in the Bay Area.',
    zh: '面向湾区厦门大学校友及朋友的讲座、聚会与志愿活动。',
  },
  upcoming: { en: 'Upcoming Events', zh: '近期活动' },
  past: { en: 'Past Events', zh: '往期活动' },
  no_upcoming: {
    en: 'There are no upcoming events scheduled at the moment. Please check back for announcements.',
    zh: '目前暂无已排定的近期活动，敬请关注后续通知。',
  },
  filter_all: { en: 'All', zh: '全部' },
  type_lecture: { en: 'Lecture', zh: '讲座' },
  type_networking: { en: 'Networking', zh: '交流活动' },
  type_social: { en: 'Social', zh: '联谊活动' },
  type_volunteer: { en: 'Volunteer', zh: '志愿活动' },
  type_cultural: { en: 'Cultural', zh: '文化活动' },
  type_other: { en: 'Event', zh: '活动' },
  format_online: { en: 'Online', zh: '线上' },
  'format_in-person': { en: 'In person', zh: '线下' },
  format_hybrid: { en: 'Hybrid', zh: '线上线下结合' },
  date: { en: 'Date', zh: '日期' },
  time: { en: 'Time', zh: '时间' },
  location: { en: 'Location', zh: '地点' },
  format: { en: 'Format', zh: '形式' },
  speakers: { en: 'Speakers', zh: '主讲嘉宾' },
  moderator: { en: 'Moderator', zh: '主持人' },
  register: { en: 'Register', zh: '立即报名' },
  register_via: { en: 'Register via', zh: '报名平台：' },
  registration_pending: {
    en: 'The registration link will be posted on this page.',
    zh: '报名链接将在本页面公布。',
  },
  poster: { en: 'Event Poster', zh: '活动海报' },
  photos: { en: 'Photos', zh: '活动照片' },
  back_to_events: { en: 'All events', zh: '返回活动列表' },
  details: { en: 'Details', zh: '详情' },
  about_event: { en: 'About this event', zh: '活动介绍' },

  // Qunxian
  qunxian_title: { en: 'Qunxian Forum', zh: '群贤会' },
  qunxian_lead: {
    en: 'The association’s lecture series for knowledge sharing and education.',
    zh: '校友会系列知识分享与教育讲座。',
  },
  qunxian_about: { en: 'About the Series', zh: '关于群贤会' },
  qunxian_archive: { en: 'Lecture Archive', zh: '历届讲座' },
  lecture_n: { en: 'Lecture {n}', zh: '第{n}讲' },
  qunxian_label: { en: 'Qunxian Forum', zh: '群贤会' },

  // Join
  join_title: { en: 'Join Us', zh: '加入我们' },
  join_lead: {
    en: 'Become part of the Xiamen University alumni community in the Bay Area.',
    zh: '加入湾区厦门大学校友大家庭。',
  },
  who_we_serve: { en: 'Who We Serve', zh: '服务对象' },
  how_to_join: { en: 'How to Join', zh: '加入方式' },
  membership_form: { en: 'Membership form', zh: '填写入会表格' },
  volunteer_heading: { en: 'Volunteer With Us', zh: '志愿者招募' },
  volunteer_form: { en: 'Volunteer sign-up', zh: '志愿者报名' },
  participate_heading: { en: 'Attend Our Events', zh: '参加活动' },
  exchange_heading: { en: 'Alumni Exchange', zh: '校友交流' },
  write_to_us: { en: 'Email us', zh: '发送邮件' },
  see_contact: { en: 'See contact information', zh: '查看联系方式' },

  // Contact
  contact_title: { en: 'Contact Us', zh: '联系我们' },
  contact_lead: {
    en: 'We welcome inquiries from alumni, partners, and the community.',
    zh: '欢迎校友、合作伙伴及社区各界与我们联系。',
  },
  email: { en: 'Email', zh: '电子邮箱' },
  mailing_address: { en: 'Mailing address', zh: '通信地址' },
  social: { en: 'Social media', zh: '社交媒体' },
  organization: { en: 'Organization', zh: '组织信息' },
  get_in_touch: { en: 'Get in Touch', zh: '联系方式' },

  // Footer
  quick_links: { en: 'Explore', zh: '网站导航' },
  rights: { en: 'All rights reserved.', zh: '保留所有权利。' },
  not_found_title: { en: 'Page not found', zh: '页面未找到' },
  not_found_text: {
    en: 'The page you are looking for does not exist or has moved.',
    zh: '您访问的页面不存在或已移动。',
  },
  go_home: { en: 'Return to the home page', zh: '返回首页' },
} as const;

export type UIKey = keyof typeof ui;
export function u(key: UIKey | string, lang: Lang, vars?: Record<string, string | number>): string {
  const entry = (ui as Record<string, { en: string; zh: string }>)[key];
  let s = entry ? entry[lang] : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

/** Chinese numerals for lecture numbers (1–99). */
export function zhNumber(n: number): string {
  const d = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (n < 10) return d[n];
  if (n < 20) return '十' + (n % 10 ? d[n % 10] : '');
  if (n < 100) return d[Math.floor(n / 10)] + '十' + (n % 10 ? d[n % 10] : '');
  return String(n);
}
