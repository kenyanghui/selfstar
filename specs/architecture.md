# 自学星球 — 技术架构方案

> 品牌官网 + AI 学习力测评 + 卡牌数字体验

---

## 1. 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| 前端框架 | Next.js 14 (App Router) | 品牌官网 + API 路由 |
| 样式 | Tailwind CSS | 快速主题化 |
| 动画 | Framer Motion / CSS | 星空粒子、卡牌翻转 |
| AI 集成 | Coze 嵌入式 Web Widget | 学习教练对话 |
| 数据存储 | JSON / SQLite (Prisma) | 测评结果、卡牌数据 |
| 部署 | Vercel / 国内 CDN | 官网托管 |
| AI 生图 | Midjourney（已有产出） | IP 形象素材 |

## 2. 项目结构

```
selflearnstar/
├── src/
│   ├── app/
│   │   ├── page.tsx            # 品牌首页
│   │   ├── layout.tsx          # 全局布局
│   │   ├── globals.css         # 全局样式
│   │   ├── about/page.tsx      # 品牌故事
│   │   ├── cards/page.tsx      # 54张卡牌展示
│   │   ├── assessment/page.tsx # AI 学习力测评
│   │   ├── coach/page.tsx      # AI 学习教练
│   │   ├── blog/page.tsx       # 学习策略文章
│   │   └── api/
│   │       ├── assessment/     # 测评接口
│   │       └── cards/          # 卡牌数据接口
│   ├── components/
│   │   ├── NavBar.tsx
│   │   ├── HeroSection.tsx     # 首页首屏
│   │   ├── CardDeck.tsx        # 卡牌交互
│   │   ├── CardDetail.tsx      # 单张卡牌详情
│   │   ├── AssessmentForm.tsx  # 测评表单
│   │   ├── RadarChart.tsx      # 能力雷达图
│   │   ├── CozeBot.tsx         # Coze 嵌入
│   │   ├── StarBackground.tsx  # 星空背景
│   │   └── Footer.tsx
│   └── lib/
│       ├── cards.ts            # 卡牌数据
│       └── assessment.ts       # 测评逻辑
├── public/
│   └── images/                 # IP形象、卡牌图、Logo
├── .env.local
└── package.json
```

## 3. 页面设计

### 首页 Hero
- 星空粒子动画背景
- 品牌口号大字："自学星球，我最大"
- IP角色 3D 渲染图居中
- CTA：探索卡牌 / 开始测评

### 卡牌展示页
- 54 张卡牌网格布局
- 点击翻转显示详情（正面 = 卡面设计，背面 = 策略说明）
- 按系列筛选（自学策略 / 学习流程 / 脑科学...）
- 响应式：移动端单列、桌面端 6 列

### AI 学习力测评
- 6 个维度，每个维度 1-5 题
- 完成后生成雷达图
- 推荐对应卡牌 + 学习策略

### AI 教练
- 内嵌 Coze Web Widget
- 预设引导问题："我该怎么预习？""怎么分配时间？"

## 4. 数据模型

### 卡牌数据 (cards.json)
```typescript
interface Card {
  id: string;
  series: string;       // 系列名
  number: number;       // 编号 1-54
  title: string;
  subtitle: string;
  model: string;         // 对应模型（黄金圈/时间轴/阶梯...）
  description: string;   // 策略说明
  tip: string;           // 一句话行动建议
  color: string;         // 卡面色值
}
```

### 测评结果
```typescript
interface AssessmentResult {
  dimensions: {
    timeAutonomy: number;    // 时间自主
    classAutonomy: number;   // 听课自主
    homeworkAutonomy: number; // 作业自主
    strategyAwareness: number; // 策略意识
    energyManagement: number;  // 精力管理
    emotionState: number;      // 情绪状态
  };
  totalScore: number;
  recommendedCards: string[]; // 推荐卡牌 ID
  recommendedCoach: string;   // 推荐教练角色
}
```

## 5. Coze 智能体集成方案

### 嵌入方式
```html
<!-- Coze Web Widget -->
<script src="https://lf-coze-web-sign-boe.byteintl.net/obj/coze-web-sign-boe/coze-web-player/latest/coze-web-player.js"></script>
```

### 预设 Prompt
在 URL/配置中传入预设问题，让 Coze 机器人以"学习力教练"身份直接开始对话。

## 6. 设计参考

- **配色**: 星空深蓝 #1a1a2e 为主色，金色 #FFD700 为点缀
- **字体**: PingFang SC + 思源黑体
- **IP形象**: 已有 Midjourney 产出，放在 public/images/
- **卡牌风格**: 极简手绘风 → 后续优化
- **参考风格**: Pop Mart 盲盒 × 太空探索

## 7. 部署方案

| 环境 | 平台 | 备注 |
|------|------|------|
| 开发 | localhost:3000 | `npm run dev` |
| 预览 | Vercel Preview | PR 自动部署 |
| 生产 | Vercel / 国内服务器 | 视用户访问情况定 |

考虑到用户在国内，如果 Vercel 访问慢，可改用：
- 阿里云 OSS + CDN（静态站）
- Railway（海外）
- 腾讯云 Serverless
