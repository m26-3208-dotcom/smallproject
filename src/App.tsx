/**
 * @file App.tsx
 * @description 하루마무리 공부노트 메인 애플리케이션 컴포넌트입니다.
 * 기숙사생의 일일 공부 요약, 복습, 통계, 인증 및 필터링 상태를 총괄합니다.
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  StudyNote,
  FilterOptions,
  UserProfile,
  StudyStats,
} from './types';
import {
  getNotes,
  saveNote,
  updateNote,
  deleteNote,
  toggleBookmark,
  calculateStats,
} from './services/storageService';
import {
  getCurrentUser,
  loginAsGuest,
  loginWithGoogle,
  logout,
} from './services/authService';

import { Header } from './components/Header';
import { StreakBanner } from './components/StreakBanner';
import { NoteEditor } from './components/NoteEditor';
import { NoteCard } from './components/NoteCard';
import { NoteFilter } from './components/NoteFilter';
import { QuickReviewModal } from './components/QuickReviewModal';
import { FirebaseGuideModal } from './components/FirebaseGuideModal';
import { AuthModal } from './components/AuthModal';
import { BookOpen, Sparkles, PlusCircle } from 'lucide-react';

export default function App() {
  // 1. 상태 정의
  const [user, setUser] = useState<UserProfile | null>(null);
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);

  // 모달 상태
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // 필터 상태
  const [filter, setFilter] = useState<FilterOptions>({
    subject: '전체',
    understanding: '전체',
    searchQuery: '',
    onlyBookmarked: false,
  });

  // 에디터 영역 스크롤 참조
  const editorRef = useRef<HTMLDivElement>(null);

  // 2. 초기 데이터 로드
  useEffect(() => {
    const initApp = async () => {
      try {
        setIsLoading(true);
        // 유저 정보 로드 (없으면 기본 게스트)
        let currentUser = getCurrentUser();
        if (!currentUser) {
          currentUser = loginAsGuest();
        }
        setUser(currentUser);

        // 노트 목록 로드
        const loadedNotes = await getNotes(currentUser?.uid);
        setNotes(loadedNotes);
      } catch (err) {
        console.error('초기화 실패:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initApp();
  }, []);

  // 3. 통계 계산 (메모이제이션)
  const stats: StudyStats = useMemo(() => {
    return calculateStats(notes);
  }, [notes]);

  // 4. 필터링된 노트 목록 계산
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      // 과목 필터
      if (filter.subject !== '전체' && note.subject !== filter.subject) {
        return false;
      }

      // 이해도 필터
      if (
        filter.understanding !== '전체' &&
        note.understanding !== filter.understanding
      ) {
        return false;
      }

      // 북마크 필터
      if (filter.onlyBookmarked && !note.isBookmarked) {
        return false;
      }

      // 검색어 필터 (주제, 핵심 배움, 소감)
      if (filter.searchQuery.trim().length > 0) {
        const query = filter.searchQuery.toLowerCase();
        const inTopic = note.topic.toLowerCase().includes(query);
        const inLearnings = note.keyLearnings.some((k) =>
          k.toLowerCase().includes(query)
        );
        const inReflection = note.reflection.toLowerCase().includes(query);
        const inSubject = note.subject.toLowerCase().includes(query);
        if (!inTopic && !inLearnings && !inReflection && !inSubject) {
          return false;
        }
      }

      return true;
    });
  }, [notes, filter]);

  // 5. 핸들러 함수들
  // 노트 저장 / 수정 완료
  const handleSaveNote = async (
    noteData: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (editingNote) {
      // 수정
      const updated = await updateNote(editingNote.id, noteData);
      if (updated) {
        setNotes((prev) =>
          prev.map((n) => (n.id === updated.id ? updated : n))
        );
      }
      setEditingNote(null);
    } else {
      // 신규 생성
      const created = await saveNote(noteData, user?.uid);
      setNotes((prev) => [created, ...prev]);
    }
  };

  // 노트 삭제
  const handleDeleteNote = async (id: string) => {
    const success = await deleteNote(id);
    if (success) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (editingNote?.id === id) {
        setEditingNote(null);
      }
    }
  };

  // 북마크 토글
  const handleToggleBookmark = async (id: string) => {
    const isBookmarked = await toggleBookmark(id);
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isBookmarked } : n))
    );
  };

  // 수정 모드 진입
  const handleStartEdit = (note: StudyNote) => {
    setEditingNote(note);
    if (editorRef.current) {
      editorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 수정 취소
  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  // 필터 변경
  const handleFilterChange = (newFilter: Partial<FilterOptions>) => {
    setFilter((prev) => ({ ...prev, ...newFilter }));
  };

  // 필터 리셋
  const handleResetFilter = () => {
    setFilter({
      subject: '전체',
      understanding: '전체',
      searchQuery: '',
      onlyBookmarked: false,
    });
  };

  // 구글 로그인
  const handleGoogleLogin = async () => {
    const loggedUser = await loginWithGoogle();
    setUser(loggedUser);
    const loadedNotes = await getNotes(loggedUser.uid);
    setNotes(loadedNotes);
  };

  // 게스트 로그인
  const handleGuestLogin = () => {
    const guest = loginAsGuest();
    setUser(guest);
  };

  // 로그아웃
  const handleLogout = async () => {
    await logout();
    const guest = loginAsGuest();
    setUser(guest);
  };

  // 에디터로 부드럽게 스크롤
  const scrollToEditor = () => {
    if (editorRef.current) {
      editorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* 1. 상단 글로벌 헤더 */}
      <Header
        user={user}
        stats={stats}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onOpenGuideModal={() => setIsGuideModalOpen(true)}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
      />

      {/* 2. 메인 컨텐츠 영역 */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7">
        {/* 상단 기숙사생 일일 격려 & 통계 배너 */}
        <StreakBanner
          stats={stats}
          onScrollToEditor={scrollToEditor}
        />

        {/* 3분 공부 정리 에디터 */}
        <div ref={editorRef} className="scroll-mt-20">
          <NoteEditor
            editingNote={editingNote}
            onSave={handleSaveNote}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        {/* 필터 및 검색 바 */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>나의 기숙사 공부 기록 타임라인</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                {filteredNotes.length}개
              </span>
            </h3>

            {notes.length > 0 && (
              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>카드형 복습하기</span>
              </button>
            )}
          </div>

          <NoteFilter
            filter={filter}
            notes={notes}
            onFilterChange={handleFilterChange}
            onResetFilter={handleResetFilter}
          />
        </div>

        {/* 노트 목록 그리드 */}
        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-xs sm:text-sm">
            노트를 불러오는 중입니다...
          </div>
        ) : filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleStartEdit}
                onDelete={handleDeleteNote}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>
        ) : (
          /* 빈 상태 (Empty State) */
          <div
            id="empty-notes-state"
            className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 sm:p-12 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
              <PlusCircle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-800 mb-1">
              {notes.length === 0
                ? '아직 작성된 공부 기록이 없습니다'
                : '조건에 맞는 공부 기록이 없습니다'}
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mb-5">
              {notes.length === 0
                ? '오늘 자습실이나 교실에서 배운 핵심을 위 입력창에 가볍게 1줄 남겨보세요!'
                : '검색어나 필터 조건을 변경하거나 초기화해 보세요.'}
            </p>
            {notes.length === 0 ? (
              <button
                onClick={scrollToEditor}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                첫 노트 작성하기
              </button>
            ) : (
              <button
                onClick={handleResetFilter}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                필터 초기화
              </button>
            )}
          </div>
        )}
      </main>

      {/* 3. 푸터 */}
      <footer className="mt-12 py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>🌙 하루마무리 공부노트 — 기숙사 생활 고등학생의 흩어지는 배움을 지켜주는 3분 루틴</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsGuideModalOpen(true)}
              className="text-slate-500 hover:text-indigo-600 underline font-medium cursor-pointer"
            >
              초보 팀 유지보수 가이드 (Firebase TODO)
            </button>
          </div>
        </div>
      </footer>

      {/* 4. 모달창들 */}
      <QuickReviewModal
        isOpen={isReviewModalOpen}
        notes={filteredNotes.length > 0 ? filteredNotes : notes}
        onClose={() => setIsReviewModalOpen(false)}
        onToggleBookmark={handleToggleBookmark}
      />

      <FirebaseGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginGoogle={handleGoogleLogin}
        onLoginGuest={handleGuestLogin}
      />
    </div>
  );
}
