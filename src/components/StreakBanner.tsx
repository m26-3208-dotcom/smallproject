/**
 * @file StreakBanner.tsx
 * @description 기숙사생을 위한 일일 공부 격려 배너 및 핵심 통계 요약 컴포넌트입니다.
 */

import React from 'react';
import { Flame, Clock, BookCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { StudyStats } from '../types';

interface StreakBannerProps {
  stats: StudyStats;
  onScrollToEditor: () => void;
}

export const StreakBanner: React.FC<StreakBannerProps> = ({
  stats,
  onScrollToEditor,
}) => {
  const hours = Math.floor(stats.totalStudyMinutes / 60);
  const remainingMins = stats.totalStudyMinutes % 60;
  const timeFormatted =
    hours > 0 ? `${hours}시간 ${remainingMins}분` : `${remainingMins}분`;

  return (
    <div
      id="streak-summary-banner"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 shadow-sm border border-slate-800"
    >
      {/* 장식용 은은한 별빛/달빛 효과 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        {/* 좌측: 기숙사 격려 메시지 */}
        <div className="space-y-1.5 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <Sparkles className="w-3 h-3" />
            <span>기숙사 소등 전 3분 정리 루틴</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {stats.todayRecorded ? (
              <span className="flex items-center gap-2">
                오늘의 배움 기록 완료! 푹 쉬세요 🌙
              </span>
            ) : (
              <span>오늘 배운 핵심 3가지만 적고 편안히 자요 🛏️</span>
            )}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {stats.todayRecorded
              ? '오늘 하루 고생 많았어요. 뇌는 자는 동안 오늘 적어둔 핵심 개념을 장기 기억으로 전환합니다.'
              : '자습실에서 방으로 돌아와 잠들기 전 3분, 오늘 머리에 남은 것을 기록하면 내일의 복습이 10배 쉬워집니다.'}
          </p>
        </div>

        {/* 우측: 3대 핵심 통계 & 작성 바로가기 */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* 통계 1: 스트릭 */}
          <div className="flex-1 sm:flex-initial bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl px-3.5 py-2.5 text-center min-w-[90px]">
            <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-medium mb-0.5">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              <span>연속 기록</span>
            </div>
            <p className="text-lg sm:text-xl font-extrabold text-white">
              {stats.currentStreak}
              <span className="text-xs font-normal text-slate-300 ml-0.5">일</span>
            </p>
          </div>

          {/* 통계 2: 총 누적 노트 */}
          <div className="flex-1 sm:flex-initial bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl px-3.5 py-2.5 text-center min-w-[90px]">
            <div className="flex items-center justify-center gap-1 text-indigo-300 text-xs font-medium mb-0.5">
              <BookCheck className="w-3.5 h-3.5" />
              <span>누적 기록</span>
            </div>
            <p className="text-lg sm:text-xl font-extrabold text-white">
              {stats.totalNotes}
              <span className="text-xs font-normal text-slate-300 ml-0.5">개</span>
            </p>
          </div>

          {/* 통계 3: 총 학습 시간 */}
          <div className="flex-1 sm:flex-initial bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl px-3.5 py-2.5 text-center min-w-[90px]">
            <div className="flex items-center justify-center gap-1 text-emerald-300 text-xs font-medium mb-0.5">
              <Clock className="w-3.5 h-3.5" />
              <span>공부 시간</span>
            </div>
            <p className="text-lg sm:text-xl font-extrabold text-white">
              {timeFormatted}
            </p>
          </div>

          {/* 기록하러 가기 액션 버튼 */}
          {!stats.todayRecorded && (
            <button
              id="banner-write-button"
              onClick={onScrollToEditor}
              className="w-full sm:w-auto mt-2 sm:mt-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>지금 3분 기록하기</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
