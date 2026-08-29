/**
 * @file Header.tsx
 * @description 상단 네비게이션 헤더 컴포넌트입니다.
 * 기숙사생 테마 디자인, 현재 날짜, 로그인 상태, Firebase 가이드 모달 버튼 등을 포함합니다.
 */

import React from 'react';
import { Moon, BookOpen, Flame, User, LogIn, LogOut, Code, Sparkles } from 'lucide-react';
import { UserProfile, StudyStats } from '../types';

interface HeaderProps {
  user: UserProfile | null;
  stats: StudyStats;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  onOpenGuideModal: () => void;
  onOpenReviewModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  stats,
  onOpenAuthModal,
  onLogout,
  onOpenGuideModal,
  onOpenReviewModal,
}) => {
  const todayFormatted = new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date());

  return (
    <header id="main-header" className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* 로고 & 슬로건 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-300 flex items-center justify-center shadow-sm">
            <Moon className="w-5 h-5 fill-amber-300/20 stroke-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-slate-900 text-lg sm:text-xl tracking-tight">
                하루마무리 공부노트
              </h1>
              <span className="hidden sm:inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                기숙사생 전용
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden md:block">
              흩어지는 오늘의 배움을 3분 만에 정돈하는 밤의 기록
            </p>
          </div>
        </div>

        {/* 우측 도구 및 계정 영역 */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* 오늘 날짜 표시 */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{todayFormatted}</span>
          </div>

          {/* 스트릭 배지 */}
          <div
            id="streak-badge"
            className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-900 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs"
            title="연속으로 공부를 기록한 날"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{stats.currentStreak}일 연속</span>
          </div>

          {/* 복습 모드 버튼 */}
          <button
            id="review-mode-button"
            onClick={onOpenReviewModal}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">오늘의 배움 복습</span>
            <span className="sm:hidden">복습</span>
          </button>

          {/* 초보자 팀 가이드 버튼 */}
          <button
            id="guide-modal-button"
            onClick={onOpenGuideModal}
            className="flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            title="초보 개발자를 위한 Firebase 연동 TODO 가이드"
          >
            <Code className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden md:inline">Firebase TODO 안내</span>
          </button>

          {/* 사용자 로그인/프로필 */}
          {user && !user.isGuest ? (
            <div className="flex items-center gap-2 pl-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1.5 rounded-lg">
                <User className="w-3.5 h-3.5 text-slate-600" />
                <span className="max-w-[70px] sm:max-w-[100px] truncate">
                  {user.displayName || '학생'}
                </span>
              </div>
              <button
                id="logout-button"
                onClick={onLogout}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                title="로그아웃"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="login-modal-button"
              onClick={onOpenAuthModal}
              className="flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">로그인 / 계정</span>
              <span className="sm:hidden">로그인</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
