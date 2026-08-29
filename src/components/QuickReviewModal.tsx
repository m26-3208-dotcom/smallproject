/**
 * @file QuickReviewModal.tsx
 * @description 잠들기 직전 침대 위나 주말에 이번 주 배운 핵심 포인트를 집중해서 넘겨볼 수 있는 플래시 카드형 복습 모달입니다.
 */

import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  CheckCircle,
  Star,
  Clock,
} from 'lucide-react';
import { StudyNote } from '../types';
import { SUBJECTS, UNDERSTANDING_CONFIG } from '../utils/constants';

interface QuickReviewModalProps {
  isOpen: boolean;
  notes: StudyNote[];
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
}

export const QuickReviewModal: React.FC<QuickReviewModalProps> = ({
  isOpen,
  notes,
  onClose,
  onToggleBookmark,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  if (!isOpen) return null;

  if (notes.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-xl">
          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">복습할 노트가 없습니다</h3>
          <p className="text-xs text-slate-500 mb-5">
            먼저 오늘 하루 공부한 내용을 가볍게 1건 기록해보세요!
          </p>
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    );
  }

  const currentNote = notes[Math.min(currentIndex, notes.length - 1)];
  const subjectConfig =
    SUBJECTS.find((s) => s.label === currentNote.subject) || SUBJECTS[7];
  const understandingConfig = UNDERSTANDING_CONFIG[currentNote.understanding];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : notes.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < notes.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      id="quick-review-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white shadow-2xl relative flex flex-col justify-between min-h-[480px]">
        {/* 상단 닫기 & 진행률 */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-400/20 text-amber-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                기숙사 취침 전 3분 핵심 복습
              </h3>
              <p className="text-[11px] text-slate-400">
                카드 {currentIndex + 1} / {notes.length}
              </p>
            </div>
          </div>

          <button
            id="close-review-modal-btn"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 중앙 복습 플래시 카드 본체 */}
        <div className="my-6 space-y-5">
          {/* 메타 태그 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-lg ${subjectConfig.color} text-white`}
              >
                {currentNote.subject}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                {understandingConfig.icon} {understandingConfig.label}
              </span>
              <span className="text-xs text-slate-400">{currentNote.date}</span>
            </div>

            <button
              onClick={() => onToggleBookmark(currentNote.id)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 transition-colors cursor-pointer"
              title="즐겨찾기 토글"
            >
              <Star
                className={`w-4 h-4 ${
                  currentNote.isBookmarked ? 'fill-amber-400' : ''
                }`}
              />
            </button>
          </div>

          {/* 주제 단원명 */}
          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
            {currentNote.topic}
          </h2>

          {/* 핵심 포인트 요약 */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-3">
            <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-indigo-400" />
              <span>오늘 머리에 새겨야 할 핵심</span>
            </p>
            <ul className="space-y-2">
              {currentNote.keyLearnings.map((item, idx) => (
                <li
                  key={idx}
                  className="text-sm sm:text-base text-slate-200 flex items-start gap-2.5 font-medium leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-indigo-500/30 text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 한 줄 소감 */}
          {currentNote.reflection && (
            <p className="text-xs sm:text-sm text-slate-400 italic bg-slate-800/40 px-4 py-2.5 rounded-xl border border-slate-800">
              💬 &quot;{currentNote.reflection}&quot;
            </p>
          )}
        </div>

        {/* 하단 네비게이션 버튼 */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            id="prev-review-card-btn"
            onClick={handlePrev}
            className="flex items-center gap-1 text-xs font-bold px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전</span>
          </button>

          <span className="text-xs text-slate-500">
            키보드 좌우 방향키로 넘기거나 다음을 누르세요
          </span>

          <button
            id="next-review-card-btn"
            onClick={handleNext}
            className="flex items-center gap-1 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer shadow-md"
          >
            <span>다음 노트</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
