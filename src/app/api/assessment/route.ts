import { NextRequest, NextResponse } from 'next/server';
import { calculateAssessment, questions } from '@/lib/assessment';

export async function GET() {
  // Return assessment questions (GET for fetching the questionnaire)
  return NextResponse.json({
    success: true,
    data: {
      totalQuestions: questions.length,
      dimensions: [
        { key: 'timeAutonomy', label: '时间自主', questions: questions.filter(q => q.dimension === 'timeAutonomy').length },
        { key: 'classAutonomy', label: '听课自主', questions: questions.filter(q => q.dimension === 'classAutonomy').length },
        { key: 'homeworkAutonomy', label: '作业自主', questions: questions.filter(q => q.dimension === 'homeworkAutonomy').length },
        { key: 'strategyAwareness', label: '策略意识', questions: questions.filter(q => q.dimension === 'strategyAwareness').length },
        { key: 'energyManagement', label: '精力管理', questions: questions.filter(q => q.dimension === 'energyManagement').length },
        { key: 'emotionState', label: '情绪状态', questions: questions.filter(q => q.dimension === 'emotionState').length },
      ],
      questions: questions.map(q => ({
        id: q.id,
        dimension: q.dimension,
        text: q.text,
        options: q.options,
      })),
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { answers } = body;

    if (!answers || typeof answers !== 'object') {
      return NextResponse.json(
        { success: false, message: '请提供有效的答案数据' },
        { status: 400 }
      );
    }

    // Validate all questions are answered
    const questionIds = questions.map(q => q.id);
    for (const id of questionIds) {
      if (answers[id] === undefined || answers[id] === null) {
        return NextResponse.json(
          { success: false, message: `问题 ${id} 未回答` },
          { status: 400 }
        );
      }
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = calculateAssessment(answers);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: '测评处理失败，请重试' },
      { status: 500 }
    );
  }
}
