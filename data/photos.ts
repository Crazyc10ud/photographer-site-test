export interface Photo {
  id: number;
  src: string;
  thumb: string;
  title: string;
  category: PhotoCategory;
  description: string;
}

export type PhotoCategory = "portrait" | "landscape" | "street" | "event";

export interface Category {
  id: "all" | PhotoCategory;
  label: string;
}

export const categories: Category[] = [
  { id: "all", label: "全部" },
  { id: "portrait", label: "人像" },
  { id: "landscape", label: "风景" },
  { id: "street", label: "街拍" },
  { id: "event", label: "活动" },
];

export const photos: Photo[] = [
  {
    id: 1,
    src: "https://picsum.photos/seed/portrait1/800/1000",
    thumb: "https://picsum.photos/seed/portrait1/400/500",
    title: "午后光影",
    category: "portrait",
    description: "自然光下的肖像，捕捉最真实的瞬间。",
  },
  {
    id: 2,
    src: "https://picsum.photos/seed/landscape1/1200/800",
    thumb: "https://picsum.photos/seed/landscape1/600/400",
    title: "山间晨曦",
    category: "landscape",
    description: "清晨的第一缕阳光洒在山巅。",
  },
  {
    id: 3,
    src: "https://picsum.photos/seed/street1/900/900",
    thumb: "https://picsum.photos/seed/street1/450/450",
    title: "城市脉动",
    category: "street",
    description: "街头摄影，记录城市的呼吸。",
  },
  {
    id: 4,
    src: "https://picsum.photos/seed/portrait2/800/1000",
    thumb: "https://picsum.photos/seed/portrait2/400/500",
    title: "静谧",
    category: "portrait",
    description: "黑白人像，剥离色彩后的情感。",
  },
  {
    id: 5,
    src: "https://picsum.photos/seed/landscape2/1200/800",
    thumb: "https://picsum.photos/seed/landscape2/600/400",
    title: "海岸黄昏",
    category: "landscape",
    description: "日落时分的海岸线，金色的余晖。",
  },
  {
    id: 6,
    src: "https://picsum.photos/seed/street2/900/900",
    thumb: "https://picsum.photos/seed/street2/450/450",
    title: "雨夜",
    category: "street",
    description: "雨后的街道，霓虹灯光的倒影。",
  },
  {
    id: 7,
    src: "https://picsum.photos/seed/portrait3/800/1000",
    thumb: "https://picsum.photos/seed/portrait3/400/500",
    title: "回眸",
    category: "portrait",
    description: "不经意间的回眸，故事感十足。",
  },
  {
    id: 8,
    src: "https://picsum.photos/seed/landscape3/1200/800",
    thumb: "https://picsum.photos/seed/landscape3/600/400",
    title: "秋色",
    category: "landscape",
    description: "层林尽染，秋天的童话。",
  },
  {
    id: 9,
    src: "https://picsum.photos/seed/event1/1000/800",
    thumb: "https://picsum.photos/seed/event1/500/400",
    title: "婚礼时刻",
    category: "event",
    description: "见证幸福的瞬间。",
  },
  {
    id: 10,
    src: "https://picsum.photos/seed/street3/900/900",
    thumb: "https://picsum.photos/seed/street3/450/450",
    title: "市井生活",
    category: "street",
    description: "平凡的日常，不平凡的故事。",
  },
  {
    id: 11,
    src: "https://picsum.photos/seed/landscape4/1200/800",
    thumb: "https://picsum.photos/seed/landscape4/600/400",
    title: "星空",
    category: "landscape",
    description: "远离城市的光污染，仰望银河。",
  },
  {
    id: 12,
    src: "https://picsum.photos/seed/event2/1000/800",
    thumb: "https://picsum.photos/seed/event2/500/400",
    title: "庆典",
    category: "event",
    description: "欢乐的气氛在空气中弥漫。",
  },
  {
    id: 13,
    src: "https://picsum.photos/seed/portrait4/800/1000",
    thumb: "https://picsum.photos/seed/portrait4/400/500",
    title: "侧颜",
    category: "portrait",
    description: "柔光下的侧脸轮廓，安静而有力量。",
  },
  {
    id: 14,
    src: "https://picsum.photos/seed/landscape5/1200/800",
    thumb: "https://picsum.photos/seed/landscape5/600/400",
    title: "云雾山中",
    category: "landscape",
    description: "山峦在云雾中若隐若现，宛如仙境。",
  },
  {
    id: 15,
    src: "https://picsum.photos/seed/street4/900/900",
    thumb: "https://picsum.photos/seed/street4/450/450",
    title: "巷弄深处",
    category: "street",
    description: "老城区的巷弄里，藏着最真实的生活。",
  },
  {
    id: 16,
    src: "https://picsum.photos/seed/portrait5/800/1000",
    thumb: "https://picsum.photos/seed/portrait5/400/500",
    title: "微笑",
    category: "portrait",
    description: "最自然的表情，最动人的瞬间。",
  },
  {
    id: 17,
    src: "https://picsum.photos/seed/landscape6/1200/800",
    thumb: "https://picsum.photos/seed/landscape6/600/400",
    title: "湖面如镜",
    category: "landscape",
    description: "平静的湖面倒映着天空与远山。",
  },
  {
    id: 18,
    src: "https://picsum.photos/seed/event3/1000/800",
    thumb: "https://picsum.photos/seed/event3/500/400",
    title: "音乐会",
    category: "event",
    description: "灯光与音乐的完美交融。",
  },
  {
    id: 19,
    src: "https://picsum.photos/seed/street5/900/900",
    thumb: "https://picsum.photos/seed/street5/450/450",
    title: "霓虹夜色",
    category: "street",
    description: "夜幕降临，城市的霓虹开始闪烁。",
  },
  {
    id: 20,
    src: "https://picsum.photos/seed/portrait6/800/1000",
    thumb: "https://picsum.photos/seed/portrait6/400/500",
    title: "光影之间",
    category: "portrait",
    description: "一半光明一半阴影，故事在交界处。",
  },
  {
    id: 21,
    src: "https://picsum.photos/seed/landscape7/1200/800",
    thumb: "https://picsum.photos/seed/landscape7/600/400",
    title: "金色麦田",
    category: "landscape",
    description: "风吹过麦田，掀起金色的波浪。",
  },
  {
    id: 22,
    src: "https://picsum.photos/seed/event4/1000/800",
    thumb: "https://picsum.photos/seed/event4/500/400",
    title: "商业活动",
    category: "event",
    description: "专业记录品牌活动的重要时刻。",
  },
  {
    id: 23,
    src: "https://picsum.photos/seed/street6/900/900",
    thumb: "https://picsum.photos/seed/street6/450/450",
    title: "早餐摊",
    category: "street",
    description: "清晨的街边早餐摊，人间烟火气。",
  },
  {
    id: 24,
    src: "https://picsum.photos/seed/landscape8/1200/800",
    thumb: "https://picsum.photos/seed/landscape8/600/400",
    title: "极光",
    category: "landscape",
    description: "北极圈的天空中，极光在舞动。",
  },
];
