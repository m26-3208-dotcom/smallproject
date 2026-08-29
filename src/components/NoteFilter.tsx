/**
 * @file NoteFilter.tsx
 * @description 저장된 공부 노트를 과목별, 이해도별, 검색어별, 북마크별로 필터링하는 컴포넌트입니다.
 */

import React from 'react';
import { Search, Filter, Star, Sparkles, X } from 'lucide-react';
import { FilterOptions, SubjectType, UnderstandingLevel, StudyNote } from '../types';
import { SUBJECTS, UNDERSTANDING_CONFIG } from '../utils/constants';

interface NoteFilterProps {
  filter: FilterOptions;
  notes: StudyNote[];
  onFilterChange: (newFilter: Partial<FilterOptions>) => void;
  onResetFilter: () => void;
}

export const NoteFilter: React.FC<NoteFilterProps> = ({
  filter,
  notes,
  onFilterChange,
  onResetFilter,
}) => {
  // 각 과목별 현재 노트 개수 계산
  const getSubjectCount = (sub: SubjectType) => {
    return notes.filter((n) => n.subject === sub).length;
  };

  const isFiltered =
    filter.subject !== '전체' ||
    filter.understanding !== '전체' ||
    filter.searchQuery.trim().length > 0 ||
    filter.onlyBookmarked;

  return (
    <div
      id="note-filter-container"
      className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4"
    >
      {/* 상단 검색바 & 북마크 필터 & 초기화 */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* 검색 입력창 */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="note-search-input"
            type="text"
            placeholder="단원명, 핵심 개념, 소감 내용 검색..."
            value={filter.searchQuery}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9.5 pr-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          />
          {filter.searchQuery && (
            <button
              onClick={() => onFilterChange({ searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 우측 단축 필터 (북마크 & 필터 초기화) */}
        <div className="flex items-center gap-2">
          {/* 주말 복습용 북마크 전용 토글 */}
          <button
            id="filter-bookmarked-toggle"
            type="button"
            onClick={() => onFilterChange({ onlyBookmarked: !filter.onlyBookmarked })}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-colors cursor-pointer ${
              filter.onlyBookmarked
                ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${
                filter.onlyBookmarked ? 'fill-white' : 'text-amber-500'
              }`}
            />
            <span>주말 복습함 (⭐)</span>
          </button>

          {/* 필터 초기화 버튼 */}
          {isFiltered && (
            <button
              id="filter-reset-button"
              type="button"
              onClick={onResetFilter}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-2 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
              title="모든 필터 초기화"
            >
              <X className="w-3.5 h-3.5" />
              <span>초기화</span>
            </button>
          )}
        </div>
      </div>

      {/* 과목별 카테고리 필터 탭 */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          id="filter-subject-all"
          type="button"
          onClick={() => onFilterChange({ subject: '전체' })}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg border whitespace-nowrap transition-colors cursor-pointer ${
            filter.subject === '전체'
              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
              : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
          }`}
        >
          전체 보기 ({notes.length})
        </button>

        {SUBJECTS.map((sub) => {
          const count = getSubjectCount(sub.label);
          const isSelected = filter.subject === sub.label;
          return (
            <button
              key={sub.label}
              id={`filter-subject-${sub.label}`}
              type="button"
              onClick={() => onFilterChange({ subject: sub.label })}
              className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                isSelected
                  ? `${sub.color} text-white border-transparent shadow-xs`
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              <span>{sub.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 이해도별 필터 */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 text-xs text-slate-500">
        <span className="font-semibold text-slate-700 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span>이해도:</span>
        </span>

        <button
          onClick={() => onFilterChange({ understanding: '전체' })}
          className={`px-2 py-1 rounded-md transition-colors cursor-pointer font-medium ${
            filter.understanding === '전체'
              ? 'bg-slate-200 text-slate-900 font-bold'
              : 'hover:bg-slate-100 text-slate-600'
          }`}
        >
          전체
        </button>

        {(['understood', 'confused', 'need_review'] as UnderstandingLevel[]).map(
          (level) => {
            const cfg = UNDERSTANDING_CONFIG[level];
            const isSelected = filter.understanding === level;
            return (
              <button
                key={level}
                onClick={() => onFilterChange({ understanding: level })}
                className={`px-2.5 py-1 rounded-md border flex items-center gap-1 transition-colors cursor-pointer font-medium ${
                  isSelected
                    ? `${cfg.badge} font-bold ring-1 ring-indigo-500`
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <span>{cfg.icon}</span>
                <span>{cfg.label}</span>
              </button>
            );
          }
        )}
      </div>
    </div>
  );
};
