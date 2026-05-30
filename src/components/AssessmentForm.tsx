'use client';

import { useState } from 'react';
import { questions, Question, DimensionKey, calculateAssessment, AssessmentResult, dimensionLabels } from '@/lib/assessment';
import RadarChart from './RadarChart';
import { getRecommendedCards } from '@/lib/cards';
import Link from 'next/link';
import Image from 'next/image';

export default function AssessmentForm() {
  const [step, setStep] = useState<'start' | 'questions' | 'result'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalQuestions = questions.length;
  const progress = Object.keys(answers).length;

  const handleAnswer = (question: Question, value: number) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const assessmentResult = calculateAssessment(answers);
    setResult(assessmentResult);
    setStep('result');
    setIsSubmitting(false);
  };

  const reset = () => {
    setStep('start');
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
  };

  if (step === 'start') {
    return (
      <div className="text-center max-w-2xl mx-auto py-12">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center mx-auto mb-6 animate-float">
          <svg className="w-10 h-10 text-star-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-4">
          自适应学习力诊断
        </h2>
        <p className="text-galaxy-offwhite/60 mb-8 max-w-md mx-auto leading-relaxed">
          AI 学习力引擎第一环。通过 {totalQuestions} 道自适应题目，
          从 6 个维度评估你的学习状态，输出能力雷达图与个性化改进方案。
        </p>

        {/* Dimension preview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8 max-w-lg mx-auto">
          {(Object.keys(dimensionLabels) as DimensionKey[]).map((key) => (
            <div
              key={key}
              className="bg-space-gray/30 rounded-lg px-3 py-2.5 border border-star-gold/10"
            >
              <p className="text-star-gold text-xs font-semibold">{dimensionLabels[key]}</p>
              <p className="text-galaxy-offwhite/40 text-[10px] mt-0.5">
                {key === 'timeAutonomy' && '时间管理能力'}
                {key === 'classAutonomy' && '课堂参与度'}
                {key === 'homeworkAutonomy' && '作业策略'}
                {key === 'strategyAwareness' && '方法掌握'}
                {key === 'energyManagement' && '精力状态'}
                {key === 'emotionState' && '心理状态'}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setStep('questions')}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold text-lg hover:scale-105 transition-all hover:shadow-lg hover:shadow-star-gold/30"
        >
          开始测评
        </button>
      </div>
    );
  }

  if (step === 'result' && result) {
    const recommendedCards = getRecommendedCards(result.recommendedCards);
    const scorePercent = Math.round((result.totalScore / result.maxScore) * 100);

    const levelConfig = {
      excellent: { label: '优秀', color: '#00D2FF', desc: '你已经是一位自主学习高手了！' },
      good: { label: '良好', color: '#FFD700', desc: '你有不错的基础，继续精进！' },
      average: { label: '一般', color: '#7B2D8B', desc: '还有很大的提升空间！' },
      needsImprovement: { label: '待提升', color: '#FF6B6B', desc: '是时候改变你的学习方式了！' },
    };

    const config = levelConfig[result.level];

    return (
      <div className="max-w-3xl mx-auto py-8 animate-fade-in">
        {/* Score overview */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-2">
            你的学习力诊断报告
          </h2>
          <p className="text-galaxy-offwhite/60 text-sm">{result.summary}</p>
        </div>

        {/* Score circle */}
        <div className="flex justify-center mb-8">
          <div
            className="relative w-32 h-32 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(${config.color} ${scorePercent}%, #2D2D44 ${scorePercent}%)`,
            }}
          >
            <div className="w-28 h-28 rounded-full bg-star-blue flex flex-col items-center justify-center">
              <span className="text-3xl font-black" style={{ color: config.color }}>
                {scorePercent}%
              </span>
              <span className="text-xs text-galaxy-offwhite/60">综合评分</span>
            </div>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-space-gray/20 rounded-2xl p-6 mb-8 border border-star-gold/10">
          <h3 className="text-star-gold font-bold text-lg mb-4 text-center">六维能力雷达图</h3>
          <RadarChart dimensions={result.dimensions} maxScore={result.maxScore} />
        </div>

        {/* Recommended cards */}
        {recommendedCards.length > 0 && (
          <div className="mb-8">
            <h3 className="text-star-gold font-bold text-lg mb-4">
              推荐给你的学习策略卡牌
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {recommendedCards.map((card) => (
                <Link
                  key={card.id}
                  href="/cards"
                  className="bg-space-gray/30 rounded-xl p-4 border border-star-gold/10 hover:border-star-gold/40 transition-all hover:-translate-y-1"
                >
                  <span
                    className="text-xs font-medium px-1.5 py-0.5 rounded-sm"
                    style={{
                      backgroundColor: `${card.color}33`,
                      color: card.color,
                    }}
                  >
                    #{card.number.toString().padStart(2, '0')}
                  </span>
                  <h4 className="text-sm font-bold text-galaxy-white mt-2" style={{ color: card.color }}>
                    {card.title}
                  </h4>
                  <p className="text-[10px] text-galaxy-offwhite/50 mt-1 line-clamp-2">
                    {card.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Recommended coach */}
        <div className="bg-space-gray/20 rounded-2xl p-6 mb-8 border border-energy-cyan/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-energy-cyan/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-energy-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-energy-cyan font-bold">推荐AI教练</h3>
              <p className="text-galaxy-offwhite/60 text-sm">{result.recommendedCoach}</p>
            </div>
          </div>
          <Link
            href="/coach"
            className="inline-flex items-center gap-1 text-energy-cyan hover:text-star-gold transition-colors text-sm"
          >
            去和AI教练聊聊你的学习计划
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-2.5 rounded-xl bg-space-gray/50 text-galaxy-offwhite/80 hover:text-star-gold border border-star-gold/20 transition-all"
          >
            重新测评
          </button>
          <Link
            href="/cards"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold text-center transition-all hover:scale-105"
          >
            浏览全部54张卡牌
          </Link>
        </div>
      </div>
    );
  }

  // Questions step
  const question = questions[currentQuestion];
  const isLast = currentQuestion === totalQuestions - 1;
  const hasAnsweredCurrent = answers[question.id] !== undefined;

  return (
    <div className="max-w-2xl mx-auto py-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-galaxy-offwhite/60 text-sm">
            第 {currentQuestion + 1} / {totalQuestions} 题
          </span>
          <span className="text-star-gold text-sm font-medium">{progress}/{totalQuestions}</span>
        </div>
        <div className="w-full h-2 bg-space-gray/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-star-gold to-energy-cyan rounded-full transition-all duration-500"
            style={{ width: `${(progress / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Dimension badge */}
      <div className="mb-4">
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-nebula-purple/20 text-nebula-purple-light">
          {dimensionLabels[question.dimension]}
        </span>
      </div>

      {/* Question */}
      <h3 className="text-xl sm:text-2xl font-bold text-galaxy-white mb-8 animate-fade-in" key={question.id}>
        {question.text}
      </h3>

      {/* Options */}
      <div className="space-y-3 animate-slide-up" key={`options-${question.id}`}>
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(question, option.value)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${
              answers[question.id] === option.value
                ? 'border-star-gold bg-star-gold/10 text-star-gold'
                : 'border-star-gold/20 bg-space-gray/30 text-galaxy-offwhite/70 hover:border-star-gold/40 hover:bg-space-gray/20'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  answers[question.id] === option.value
                    ? 'border-star-gold bg-star-gold'
                    : 'border-galaxy-offwhite/30'
                }`}
              >
                {answers[question.id] === option.value && (
                  <svg className="w-3 h-3 text-star-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-sm sm:text-base">{option.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          className="px-4 py-2 rounded-lg text-galaxy-offwhite/60 hover:text-galaxy-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          上一题
        </button>

        {isLast && hasAnsweredCurrent ? (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold transition-all hover:scale-105 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                分析中...
              </span>
            ) : (
              '查看测评结果'
            )}
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
