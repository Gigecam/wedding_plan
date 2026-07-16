# 技术架构文档

## 1. 架构设计
纯前端单页应用（SPA），数据持久化基于浏览器 `localStorage`，无需后端服务；以阶段调度器根据婚礼日期自动切换功能模块。

```mermaid
flowchart TD
    subgraph Frontend["前端层 React SPA"]
        R["路由 (React Router)"]
        P["页面组件"]
        S["阶段调度器 (依据婚礼日期)"]
        Store["本地数据层 (localStorage 封装)"]
    end
    subgraph Data["数据层 (浏览器)"]
        LS["localStorage: 宾客/留言/席位/照片/设置"]
        Seed["Mock 种子数据"]
    end
    subgraph Ext["外部服务"]
        Map["地图跳转 (系统地图 App)"]
    end
    R --> P
    P --> S
    P --> Store
    Store --> LS
    LS --> Seed
    P -.跳转.-> Map
```

## 2. 技术说明
- 前端：React@18 + tailwindcss@3 + vite
- 初始化工具：vite-init（`npm create vite@latest wedding -- --template react`）
- 路由：react-router-dom@6
- 动效：motion（Framer Motion）+ CSS 动画
- 图标：lucide-react
- 后端：无（纯前端 + localStorage）
- 数据：Mock 种子数据（新人信息、示例宾客、示例留言、示例照片），首次加载写入 localStorage

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 宾客首页：根据阶段渲染请柬/前一周/当天视图 |
| `/rsvp` | 出席登记表单页 |
| `/gallery` | 无限照片墙 |
| `/schedule` | 流程时间表 / 当日流程（按阶段切换） |
| `/dresscode` | Dresscode 着装指南 |
| `/location` | 地址导航 |
| `/wishes` | 祝福留言板 |
| `/seat` | 座位查询 |
| `/menu` | 婚礼菜单 |
| `/live` | 实时照片 |
| `/whisper` | 悄悄话匿名留言 |
| `/admin` | 管理后台登录 |
| `/admin/guests` | 宾客管理 |
| `/admin/seating` | 席位安排（拖拽排桌） |
| `/admin/stats` | 访问统计 |
| `/admin/settings` | 网站设置 |

## 4. API 定义
不适用（纯前端，数据通过本地数据层 `src/lib/store.js` 读写 localStorage）。

## 5. 服务端架构
不适用。

## 6. 数据模型

### 6.1 数据模型定义
```mermaid
erDiagram
    SETTINGS ||--o{ GUEST : "配置"
    GUEST ||--o{ WISH : "提交"
    GUEST ||--o{ WHISPER : "发送"
    SEAT_TABLE ||--o{ GUEST : "入座"
    SETTINGS ||--o{ PHOTO : "展示"
    SETTINGS ||--o{ MENU_ITEM : "提供"
    SETTINGS ||--o{ SCHEDULE_ITEM : "安排"

    SETTINGS {
        string coupleNames
        string weddingDate
        string venue
        string address
        string latLng
        string adminPassword
        string themeColor
        string phaseOverride
    }
    GUEST {
        string id PK
        string name
        string phone
        int attendees
        string diet
        string rsvpStatus
        string tableId FK
    }
    WISH {
        string id PK
        string name
        string content
        datetime createdAt
        int likes
    }
    WHISPER {
        string id PK
        string content
        datetime createdAt
        boolean read
    }
    SEAT_TABLE {
        string id PK
        string name
        int capacity
    }
    PHOTO {
        string id PK
        string url
        string caption
        datetime createdAt
    }
    MENU_ITEM {
        string id PK
        string category
        string name
        string desc
    }
    SCHEDULE_ITEM {
        string id PK
        string time
        string title
        string location
        string note
    }
```

### 6.2 数据定义语言
使用 localStorage JSON 结构（伪 DDL）：
```json
{
  "wedding_settings": { "coupleNames": "温敏 · 程丽慧", "weddingDate": "2026-10-18T16:00:00+08:00", "venue": "云栖玫瑰园", "address": "杭州市西湖区云栖路 1 号", "adminPassword": "love2026" },
  "wedding_guests": [{ "id": "g1", "name": "张伟", "phone": "13800000000", "attendees": 2, "diet": "无", "rsvpStatus": "pending", "tableId": null }],
  "wedding_wishes": [{ "id": "w1", "name": "李娜", "content": "祝你们白头偕老！", "createdAt": "2026-09-01T10:00:00Z", "likes": 3 }],
  "wedding_whispers": [{ "id": "wh1", "content": "新娘今天真美", "createdAt": "2026-10-18T12:00:00Z", "read": false }],
  "wedding_tables": [{ "id": "t1", "name": "主桌", "capacity": 10 }],
  "wedding_photos": [{ "id": "p1", "url": "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=...", "caption": "我们的故事", "createdAt": "2026-08-01T00:00:00Z" }],
  "wedding_menu": [{ "id": "m1", "category": "凉菜", "name": "桂花糯米藕", "desc": "江南风味" }],
  "wedding_schedule": [{ "id": "s1", "time": "16:00", "title": "迎宾", "location": "玫瑰园大堂", "note": "签到合影" }]
}
```
