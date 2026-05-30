import { NextRequest, NextResponse } from 'next/server';
import { cardData, cardSeries, getCardsBySeries } from '@/lib/cards';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const series = searchParams.get('series');
  const id = searchParams.get('id');

  // Return single card by ID
  if (id) {
    const card = cardData.find(c => c.id === id);
    if (!card) {
      return NextResponse.json(
        { success: false, message: '卡牌不存在' },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      data: card,
    });
  }

  // Return cards filtered by series or all
  const cards = series ? getCardsBySeries(series) : cardData;
  return NextResponse.json({
    success: true,
    data: {
      total: cards.length,
      series: series || 'all',
      cards,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { success: false, message: '请提供卡牌ID数组' },
        { status: 400 }
      );
    }

    const cards = ids
      .map((id: string) => cardData.find(c => c.id === id))
      .filter(Boolean);

    return NextResponse.json({
      success: true,
      data: {
        requested: ids.length,
        found: cards.length,
        cards,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: '获取卡牌数据失败' },
      { status: 500 }
    );
  }
}
