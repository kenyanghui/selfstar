# HANDOFF — Claude ↔ Codex 接力文档

## 当前项目
> 甄锦弘 — 自学星球（甄想释学）AI二次元IP文具

## 任务状态
- [x] 项目调研（飞书文档已读取）
- [x] PRD 已产出
- [x] 技术架构已产出
- [ ] 品牌官网骨架生成 ← **当前交棒位置：Codex**
- [ ] AI 学习力测评开发
- [ ] 卡牌数字版交互
- [ ] Coze 智能体集成
- [ ] 代码审查 & 交付

## 已完成
- **飞书文档读取** → 11次教练课的完整辅导记录
- **PRD** → `specs/prd.md`
- **技术架构** → `specs/architecture.md`

## 上下文
- **品牌名**: 自学星球 / 甄想释学 
- **口号**: "自学星球，我最大" / "杀死补习班"
- **方法论**: 叶修《学习的逻辑》— 高强度用脑、学习中心论
- **学员**: 初一（男生），有 AI 工具使用经验（Coze、Midjourney、扣子）
- **已有数字资产**: Logo（注册中）、卡牌设计稿、Coze 智能体、论文
- **实物产品**: 54张学习策略扑克卡牌
- **软件定位**: 品牌官网 + AI 学习力测评 + 卡牌数字版

## 给 Codex 的具体指令

在 `src/` 下创建自学星球品牌官网（Next.js + Tailwind）：

### 1. 项目初始化
```bash
# 在 selflearnstar/src/ 下创建
npx create-next-app@latest selflearnstar --typescript --tailwind --eslint --app --src-dir
```

### 2. 页面清单
- `src/app/page.tsx` — 品牌首页（Hero + 品牌理念 + 产品展示 + Coze 智能体入口）
- `src/app/about/page.tsx` — 关于自学星球（品牌故事 + 方法论）
- `src/app/cards/page.tsx` — 54张卡牌展示（交互式浏览）
- `src/app/assessment/page.tsx` — AI 学习力测评（简版问卷）
- `src/app/blog/page.tsx` — 学习策略文章
- `src/app/coach/page.tsx` — AI 学习教练（内嵌 Coze 或自建聊天）

### 3. 设计风格
- 主体色：深邃星空蓝 (#1a1a2e) + 星芒金 (#FFD700)
- 二次元 IP 角色作为视觉核心
- 风格：年轻、有活力、有点潮
- 移动端优先

### 4. API 路由
- `src/app/api/assessment/route.ts` — 学习力测评逻辑
- `src/app/api/cards/route.ts` — 卡牌数据接口

### 5. 关键组件
- `src/components/NavBar.tsx`
- `src/components/CardDeck.tsx` — 卡牌交互组件
- `src/components/AssessmentForm.tsx` — 测评表单
- `src/components/CozeBot.tsx` — Coze 智能体嵌入
- `src/components/StarBackground.tsx` — 星空背景动画

### 6. 先 mock 数据
所有 API 先返回假数据，AI 集成留到下一轮。

---

## 交棒记录
| 时间 | 从 | 到 | 说明 |
|------|----|----|------|
| 2026-05-29 | Claude | Codex | 品牌官网骨架生成 |
