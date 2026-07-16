import type {
  Settings,
  Guest,
  Wish,
  Whisper,
  SeatTable,
  Photo,
  MenuItem,
  ScheduleItem,
} from "./types";

// 图片生成 helper（按要求使用站点 text_to_image 资源）
const img = (prompt: string, size = "landscape_4_3") =>
  `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${size}`;

export const seedSettings: Settings = {
  coupleNames: "温敏 · 程丽慧",
  groomName: "温敏",
  brideName: "程丽慧",
  weddingDate: "2026-10-18T16:00:00+08:00",
  venue: "云栖玫瑰园 · 玫瑰厅",
  address: "杭州市西湖区云栖路 1 号",
  latLng: "30.1906,120.0999",
  adminPassword: "love2026",
  themeColor: "#C9A96E",
  phaseOverride: "auto",
  story:
    "我们相识于一个落雨的秋日，从一杯拿铁开始，到如今的执手一生。愿与你在场每一位亲友，共同见证这段山海可期的旅程。",
  dresscode:
    "建议大地色系 / 雾粉 · 鼠尾草绿 · 暖金；男士商务休闲西装，女士连衣裙或套装；避免纯白与正红，把这两色留给新娘。",
};

export const seedGuests: Guest[] = [
  { id: "g1", name: "张伟", phone: "13800000001", attendees: 2, diet: "无", rsvpStatus: "attending", tableId: "t2", group: "大学同学" },
  { id: "g2", name: "李娜", phone: "13800000002", attendees: 1, diet: "素食", rsvpStatus: "attending", tableId: "t1", group: "亲戚" },
  { id: "g3", name: "王芳", phone: "13800000003", attendees: 3, diet: "无", rsvpStatus: "pending", tableId: null, group: "同事" },
  { id: "g4", name: "刘洋", phone: "13800000004", attendees: 2, diet: "海鲜过敏", rsvpStatus: "attending", tableId: "t2", group: "大学同学" },
  { id: "g5", name: "陈静", phone: "13800000005", attendees: 1, diet: "无", rsvpStatus: "declined", tableId: null, group: "亲戚" },
  { id: "g6", name: "赵磊", phone: "13800000006", attendees: 2, diet: "无", rsvpStatus: "attending", tableId: "t3", group: "同事" },
  { id: "g7", name: "孙婷", phone: "13800000007", attendees: 1, diet: "无", rsvpStatus: "attending", tableId: "t1", group: "闺蜜" },
  { id: "g8", name: "周晨", phone: "13800000008", attendees: 4, diet: "无", rsvpStatus: "pending", tableId: null, group: "亲戚" },
];

export const seedWishes: Wish[] = [
  { id: "w1", name: "小鹿", avatar: "🦌", content: "从校服到婚纱，愿你们的故事永远浪漫如初。", createdAt: "2026-09-20T10:00:00Z", likes: 12 },
  { id: "w2", name: "阿哲", avatar: "🐻", content: "墨哥，照顾好我们家小溪！新婚快乐！", createdAt: "2026-09-22T14:30:00Z", likes: 8 },
  { id: "w3", name: "林夕夕", avatar: "🌸", content: "愿往后余生，冷暖有相知，喜乐有分享。", createdAt: "2026-09-25T09:12:00Z", likes: 25 },
  { id: "w4", name: "老周", avatar: "🎩", content: "百年好合，早生贵子！", createdAt: "2026-09-28T18:00:00Z", likes: 5 },
  { id: "w5", name: "安安", avatar: "🕊️", content: "愿你们所求皆如愿，所行化坦途。", createdAt: "2026-10-01T11:20:00Z", likes: 19 },
];

export const seedWhispers: Whisper[] = [
  { id: "wh1", content: "新娘今天真的太美了，眼眶都湿了。", createdAt: "2026-10-18T12:00:00Z", read: false },
  { id: "wh2", content: "新郎的眼里有光，是真的爱她。", createdAt: "2026-10-18T12:30:00Z", read: false },
];

export const seedTables: SeatTable[] = [
  { id: "t1", name: "主桌", capacity: 8 },
  { id: "t2", name: "A1 · 大学", capacity: 10 },
  { id: "t3", name: "A2 · 同事", capacity: 10 },
  { id: "t4", name: "B1 · 亲戚", capacity: 10 },
];

export const seedPhotos: Photo[] = [
  { id: "p1", url: img("a couple in soft beige wedding attire embracing under autumn maple leaves, film photography, warm golden light, editorial", "portrait_4_3"), caption: "初见 · 秋", createdAt: "2025-10-01T00:00:00Z", width: 800, height: 600, order: 0 },
  { id: "p2", url: img("romantic wedding couple holding hands walking through a misty sage green garden, soft pastel, xiaohongshu aesthetic", "landscape_4_3"), caption: "同行", createdAt: "2025-10-01T00:00:00Z", width: 800, height: 600, order: 1 },
  { id: "p3", url: img("close up of two wedding rings on a blush pink silk ribbon with eucalyptus leaves, minimal luxury", "square"), caption: "信物", createdAt: "2025-10-01T00:00:00Z", width: 800, height: 800, order: 2 },
  { id: "p4", url: img("bride in simple silk gown looking out a window, soft morning light, candid film portrait", "portrait_4_3"), caption: "晨光", createdAt: "2026-03-12T00:00:00Z", width: 800, height: 600, order: 0 },
  { id: "p5", url: img("a couple laughing together at a cafe with two lattes, cozy autumn afternoon, warm tones", "landscape_4_3"), caption: "一杯拿铁的开始", createdAt: "2026-03-12T00:00:00Z", width: 800, height: 600, order: 1 },
  { id: "p6", url: img("wedding bouquet of blush peonies and sage eucalyptus wrapped in cream ribbon on marble", "square"), caption: "手捧", createdAt: "2026-03-12T00:00:00Z", width: 800, height: 800, order: 2 },
  { id: "p7", url: img("couple silhouette against golden sunset over a rose garden, dreamy backlight", "landscape_16_9"), caption: "落日玫瑰园", createdAt: "2026-03-12T00:00:00Z", width: 800, height: 450, order: 3 },
  { id: "p8", url: img("two coffee cups and a shared notebook on a wooden table, autumn leaves outside window", "square"), caption: "日常", createdAt: "2026-06-08T00:00:00Z", width: 800, height: 800, order: 0 },
  { id: "p9", url: img("groom in beige suit adjusting bride's veil, intimate moment, film grain", "portrait_4_3"), caption: "整理", createdAt: "2026-06-08T00:00:00Z", width: 800, height: 600, order: 1 },
  { id: "p10", url: img("a vintage wedding invitation card with gold foil and pressed flowers on cream linen", "landscape_4_3"), caption: "请柬", createdAt: "2026-06-08T00:00:00Z", width: 800, height: 600, order: 2 },
  { id: "p11", url: img("couple sitting back to back in a sunlit garden reading books, peaceful, sage green palette", "portrait_4_3"), caption: "午后", createdAt: "2026-09-20T00:00:00Z", width: 800, height: 600, order: 0 },
  { id: "p12", url: img("hands intertwined showing engagement ring, blurred bokeh of string lights behind", "square"), caption: "是的", createdAt: "2026-09-20T00:00:00Z", width: 800, height: 800, order: 1 },
];

export const seedMenu: MenuItem[] = [
  { id: "m1", category: "凉菜", name: "桂花糯米藕", desc: "江南秋意 · 清甜" },
  { id: "m2", category: "凉菜", name: "翡翠青豆泥", desc: "薄荷点缀" },
  { id: "m3", category: "凉菜", name: "陈年花雕醉虾", desc: "温润" },
  { id: "m4", category: "热菜", name: "金汤小米海参", desc: "主厨推荐" },
  { id: "m5", category: "热菜", name: "荷香粉蒸肉", desc: "时令" },
  { id: "m6", category: "热菜", name: "清蒸鲈鱼", desc: "一帆风顺" },
  { id: "m7", category: "热菜", name: "松露野菌炖鸡", desc: "山野之味" },
  { id: "m8", category: "主食", name: "长寿面", desc: "双碗 · 情长意长" },
  { id: "m9", category: "甜点", name: "玫瑰荔枝慕斯", desc: "园中之花" },
  { id: "m10", category: "甜点", name: "金箔巧克力礼盒", desc: "甜至余生" },
];

export const seedSchedule: ScheduleItem[] = [
  { id: "s1", time: "15:30", title: "宾客签到", location: "玫瑰园大堂", note: "签到墙合影留念" },
  { id: "s2", time: "16:00", title: "婚礼仪式", location: "玫瑰厅", note: "请提前入座 · 仪式期间请勿走动" },
  { id: "s3", time: "16:45", title: "新人致辞", location: "玫瑰厅", note: "聆听与祝福" },
  { id: "s4", time: "17:15", title: "合影环节", location: "花园", note: "按桌次依次合影" },
  { id: "s5", time: "18:00", title: "晚宴开始", location: "宴会厅", note: "开席敬酒" },
  { id: "s6", time: "19:30", title: "互动游戏", location: "宴会厅", note: "惊喜环节" },
  { id: "s7", time: "20:30", title: "切蛋糕 · 送客", location: "宴会厅", note: "伴手礼发放" },
];

export const seedScheduleDay: ScheduleItem[] = [
  { id: "sd1", time: "10:00", title: "新人化妆造型", location: "新娘房", note: "请准时到达" },
  { id: "sd2", time: "13:00", title: "彩排走位", location: "玫瑰厅", note: "全体伴郎伴娘到场" },
  { id: "sd3", time: "15:30", title: "宾客签到", location: "玫瑰园大堂", note: "签到墙合影留念" },
  { id: "sd4", time: "16:00", title: "婚礼仪式", location: "玫瑰厅", note: "请提前入座" },
  { id: "sd5", time: "18:00", title: "晚宴开始", location: "宴会厅", note: "开席敬酒" },
  { id: "sd6", time: "20:30", title: "送客", location: "宴会厅", note: "伴手礼发放" },
];
