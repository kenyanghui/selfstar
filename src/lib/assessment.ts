export interface Question {
  id: string;
  dimension: DimensionKey;
  text: string;
  options: { label: string; value: number }[];
}

export type DimensionKey =
  | 'timeAutonomy'
  | 'classAutonomy'
  | 'homeworkAutonomy'
  | 'strategyAwareness'
  | 'energyManagement'
  | 'emotionState';

export interface AssessmentResult {
  dimensions: Record<DimensionKey, number>;
  totalScore: number;
  maxScore: number;
  level: 'excellent' | 'good' | 'average' | 'needsImprovement';
  recommendedCards: string[];
  recommendedCoach: string;
  summary: string;
}

export const dimensionLabels: Record<DimensionKey, string> = {
  timeAutonomy: '时间自主',
  classAutonomy: '听课自主',
  homeworkAutonomy: '作业自主',
  strategyAwareness: '策略意识',
  energyManagement: '精力管理',
  emotionState: '情绪状态',
};

export const dimensionDescriptions: Record<DimensionKey, string> = {
  timeAutonomy: '你能自主安排学习时间，还是被安排？',
  classAutonomy: '你是课堂的主人，还是被动听讲？',
  homeworkAutonomy: '你能否自主选择作业重点？',
  strategyAwareness: '你了解高效学习策略吗？',
  energyManagement: '你是否管理好自己的精力和作息？',
  emotionState: '学习时你的情绪状态如何？',
};

export const questions: Question[] = [
  // 时间自主
  {
    id: 't1',
    dimension: 'timeAutonomy',
    text: '每天放学后的时间，你是如何安排的？',
    options: [
      { label: '完全被家长/补习班安排', value: 1 },
      { label: '大部分被安排，少量自由时间', value: 2 },
      { label: '一半安排一半自主', value: 3 },
      { label: '大部分自己规划', value: 4 },
      { label: '完全自主安排', value: 5 },
    ],
  },
  {
    id: 't2',
    dimension: 'timeAutonomy',
    text: '你每周有多少时间可以用来做自己感兴趣的学习？',
    options: [
      { label: '几乎没有', value: 1 },
      { label: '1-2小时', value: 2 },
      { label: '3-5小时', value: 3 },
      { label: '6-10小时', value: 4 },
      { label: '10小时以上', value: 5 },
    ],
  },
  {
    id: 't3',
    dimension: 'timeAutonomy',
    text: '你在制定学习计划时，通常：',
    options: [
      { label: '从不做计划', value: 1 },
      { label: '按老师/家长要求做', value: 2 },
      { label: '偶尔自己计划', value: 3 },
      { label: '经常制定并执行计划', value: 4 },
      { label: '每周精细规划并灵活调整', value: 5 },
    ],
  },
  // 听课自主
  {
    id: 'c1',
    dimension: 'classAutonomy',
    text: '上课前你会预习吗？',
    options: [
      { label: '从不预习', value: 1 },
      { label: '偶尔翻翻书', value: 2 },
      { label: '有时会提前看', value: 3 },
      { label: '经常预习并标记问题', value: 4 },
      { label: '每次预习并带着问题上课', value: 5 },
    ],
  },
  {
    id: 'c2',
    dimension: 'classAutonomy',
    text: '课堂上你通常是怎样的状态？',
    options: [
      { label: '发呆或走神', value: 1 },
      { label: '被动听讲，不记笔记', value: 2 },
      { label: '听讲并记笔记', value: 3 },
      { label: '边听边思考提问', value: 4 },
      { label: '主动参与，与老师互动', value: 5 },
    ],
  },
  {
    id: 'c3',
    dimension: 'classAutonomy',
    text: '遇到听不懂的内容，你会：',
    options: [
      { label: '算了不管', value: 1 },
      { label: '课后抄同学笔记', value: 2 },
      { label: '标记下来课后看', value: 3 },
      { label: '课后问老师或同学', value: 4 },
      { label: '立刻标记，课后研究并找相关资料', value: 5 },
    ],
  },
  // 作业自主
  {
    id: 'h1',
    dimension: 'homeworkAutonomy',
    text: '你完成作业的顺序通常是什么？',
    options: [
      { label: '随便拿哪科做哪科', value: 1 },
      { label: '按老师布置的顺序', value: 2 },
      { label: '先做简单的再做难的', value: 3 },
      { label: '先做薄弱科目', value: 4 },
      { label: '按优先级策略安排', value: 5 },
    ],
  },
  {
    id: 'h2',
    dimension: 'homeworkAutonomy',
    text: '遇到不会做的题目，你通常：',
    options: [
      { label: '空着或抄答案', value: 1 },
      { label: '问同学要答案', value: 2 },
      { label: '看参考答案理解', value: 3 },
      { label: '先自己思考再查资料', value: 4 },
      { label: '反复钻研直到弄懂', value: 5 },
    ],
  },
  {
    id: 'h3',
    dimension: 'homeworkAutonomy',
    text: '你会对作业进行取舍吗？（比如减少已掌握的科目作业时间）',
    options: [
      { label: '从不，全部完成', value: 1 },
      { label: '偶尔会跳过一些', value: 2 },
      { label: '有时会调整重点', value: 3 },
      { label: '经常有策略地安排', value: 4 },
      { label: '每次都按需分配时间', value: 5 },
    ],
  },
  // 策略意识
  {
    id: 's1',
    dimension: 'strategyAwareness',
    text: '你听说过"高强度用脑"这个概念吗？',
    options: [
      { label: '完全没听过', value: 1 },
      { label: '好像在哪听过', value: 2 },
      { label: '大概知道意思', value: 3 },
      { label: '了解并能简单解释', value: 4 },
      { label: '很熟悉并会主动运用', value: 5 },
    ],
  },
  {
    id: 's2',
    dimension: 'strategyAwareness',
    text: '你如何准备考试？',
    options: [
      { label: '临时抱佛脚', value: 1 },
      { label: '刷题为主', value: 2 },
      { label: '复习笔记和错题', value: 3 },
      { label: '系统复习+专项突破', value: 4 },
      { label: '制定策略+主动输出+反思调整', value: 5 },
    ],
  },
  {
    id: 's3',
    dimension: 'strategyAwareness',
    text: '你知道自己的学习风格和优劣势吗？',
    options: [
      { label: '完全不清楚', value: 1 },
      { label: '大概知道哪科学得不好', value: 2 },
      { label: '了解强弱科目', value: 3 },
      { label: '清楚自己的学习特点', value: 4 },
      { label: '能针对性地选择学习策略', value: 5 },
    ],
  },
  // 精力管理
  {
    id: 'e1',
    dimension: 'energyManagement',
    text: '你每天平均睡多少小时？',
    options: [
      { label: '少于6小时', value: 1 },
      { label: '6-7小时', value: 2 },
      { label: '7-8小时', value: 3 },
      { label: '8-9小时', value: 4 },
      { label: '9小时以上', value: 5 },
    ],
  },
  {
    id: 'e2',
    dimension: 'energyManagement',
    text: '你每周运动几次？',
    options: [
      { label: '几乎不运动', value: 1 },
      { label: '偶尔动一下', value: 2 },
      { label: '每周1-2次', value: 3 },
      { label: '每周3-4次', value: 4 },
      { label: '每周5次以上', value: 5 },
    ],
  },
  {
    id: 'e3',
    dimension: 'energyManagement',
    text: '学习时你能保持专注多长时间？',
    options: [
      { label: '不到10分钟', value: 1 },
      { label: '10-20分钟', value: 2 },
      { label: '20-30分钟', value: 3 },
      { label: '30-45分钟', value: 4 },
      { label: '45分钟以上', value: 5 },
    ],
  },
  // 情绪状态
  {
    id: 'm1',
    dimension: 'emotionState',
    text: '提到学习，你第一反应是？',
    options: [
      { label: '非常痛苦', value: 1 },
      { label: '有点烦', value: 2 },
      { label: '还行吧', value: 3 },
      { label: '挺有意思的', value: 4 },
      { label: '充满期待和热情', value: 5 },
    ],
  },
  {
    id: 'm2',
    dimension: 'emotionState',
    text: '考试没考好时，你通常会：',
    options: [
      { label: '非常沮丧，不想学了', value: 1 },
      { label: '难过几天', value: 2 },
      { label: '有点失落但很快过去', value: 3 },
      { label: '分析原因寻找改进', value: 4 },
      { label: '积极面对，制定提升计划', value: 5 },
    ],
  },
  {
    id: 'm3',
    dimension: 'emotionState',
    text: '你学习时有压力管理的方法吗？',
    options: [
      { label: '完全不会处理压力', value: 1 },
      { label: '打游戏/刷手机逃避', value: 2 },
      { label: '和朋友聊天舒缓', value: 3 },
      { label: '有放松技巧（运动/音乐等）', value: 4 },
      { label: '有系统的压力管理方法', value: 5 },
    ],
  },
];

export const allCardIds = [
  'c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10',
  'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c20',
  'c21', 'c22', 'c23', 'c24', 'c25', 'c26', 'c27', 'c28', 'c29', 'c30',
  'c31', 'c32', 'c33', 'c34', 'c35', 'c36', 'c37', 'c38', 'c39', 'c40',
  'c41', 'c42', 'c43', 'c44', 'c45', 'c46', 'c47', 'c48', 'c49', 'c50',
  'c51', 'c52', 'c53', 'c54',
];

const dimensionCardMap: Record<DimensionKey, string[]> = {
  timeAutonomy: ['c07', 'c16', 'c17', 'c18', 'c25'],
  classAutonomy: ['c08', 'c10', 'c11', 'c26', 'c27'],
  homeworkAutonomy: ['c09', 'c12', 'c13', 'c28', 'c29'],
  strategyAwareness: ['c01', 'c04', 'c06', 'c14', 'c15', 'c30', 'c31', 'c32'],
  energyManagement: ['c05', 'c19', 'c20', 'c21', 'c33'],
  emotionState: ['c22', 'c23', 'c24', 'c34', 'c35'],
};

export function calculateAssessment(
  answers: Record<string, number>
): AssessmentResult {
  const dimensions = Object.keys(dimensionLabels) as DimensionKey[];
  const dimensionScores: Record<DimensionKey, number> = {} as Record<DimensionKey, number>;
  let totalScore = 0;
  let maxScore = 0;

  for (const dim of dimensions) {
    const dimQuestions = questions.filter((q) => q.dimension === dim);
    const dimMax = dimQuestions.length * 5;
    const dimScore = dimQuestions.reduce((sum, q) => {
      return sum + (answers[q.id] || 0);
    }, 0);
    dimensionScores[dim] = dimScore;
    totalScore += dimScore;
    maxScore += dimMax;
  }

  const percentage = totalScore / maxScore;
  let level: AssessmentResult['level'];
  if (percentage >= 0.8) level = 'excellent';
  else if (percentage >= 0.6) level = 'good';
  else if (percentage >= 0.4) level = 'average';
  else level = 'needsImprovement';

  // Find weakest dimensions for card recommendations
  const sortedDims = [...dimensions].sort(
    (a, b) => dimensionScores[a] - dimensionScores[b]
  );
  const weakestDims = sortedDims.slice(0, 3);

  const recommendedCards: string[] = [];
  const addedCards = new Set<string>();
  for (const dim of weakestDims) {
    const cards = dimensionCardMap[dim];
    for (const cardId of cards) {
      if (!addedCards.has(cardId) && recommendedCards.length < 5) {
        recommendedCards.push(cardId);
        addedCards.add(cardId);
      }
    }
  }

  if (recommendedCards.length === 0) {
    recommendedCards.push('c01', 'c04', 'c06');
  }

  // Determine recommended coach based on weakest area
  const weakestDim = weakestDims[0];
  const coachMap: Record<DimensionKey, string> = {
    timeAutonomy: '学习力教练',
    classAutonomy: '各科老师',
    homeworkAutonomy: '学习力教练',
    strategyAwareness: '课程顾问',
    energyManagement: '学习力教练',
    emotionState: '文科老师',
  };

  const levelSummary: Record<AssessmentResult['level'], string> = {
    excellent: '你的自主学习能力非常出色！继续保持，同时可以挑战更高阶的学习策略。',
    good: '你有不错的学习基础，在某些方面还有提升空间。针对性的策略会让你的学习效率翻倍！',
    average: '你的学习习惯还有不少可以优化的地方。别担心，通过系统训练，你的学习力会大幅提升！',
    needsImprovement:
      '你目前的学习方式可能需要一场革命。自主学习并不难，只是需要正确的方法！',
  };

  return {
    dimensions: dimensionScores,
    totalScore,
    maxScore,
    level,
    recommendedCards,
    recommendedCoach: coachMap[weakestDim],
    summary: levelSummary[level],
  };
}
