/**
 * @file NoteEditor.tsx
 * @description 하루 공부 내용을 3분 만에 간편하게 기록하는 에디터 컴포넌트입니다.
 * 초보자도 코드를 쉽게 읽고 수정할 수 있도록 상태 관리와 주석이 깔끔하게 작성되어 있습니다.
 */

import React, { useState, useEffect } from 'react';
import {
  PenLine,
  Plus,
  Trash2,
  Save,
  X,
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { StudyNote, SubjectType, UnderstandingLevel } from '../types';
import {
  SUBJECTS,
  UNDERSTANDING_CONFIG,
  QUICK_DURATION_OPTIONS,
} from '../utils/constants';
import { getTodayDateString } from '../services/storageService';

interface NoteEditorProps {
  editingNote: StudyNote | null;
  onSave: (noteData: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onCancelEdit: () => void;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  editingNote,
  onSave,
  onCancelEdit,
}) => {
  // 폼 상태값들
  const [date, setDate] = useState<string>(getTodayDateString());
  const [subject, setSubject] = useState<SubjectType>('수학');
  const [topic, setTopic] = useState<string>('');
  const [keyLearnings, setKeyLearnings] = useState<string[]>(['', '']);
  const [understanding, setUnderstanding] = useState<UnderstandingLevel>('understood');
  const [studyMinutes, setStudyMinutes] = useState<number>(60);
  const [reflection, setReflection] = useState<string>('');
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<boolean>(false);

  // 수정 모드 진입 시 기존 데이터 채우기
  useEffect(() => {
    if (editingNote) {
      setDate(editingNote.date);
      setSubject(editingNote.subject);
      setTopic(editingNote.topic);
      setKeyLearnings(
        editingNote.keyLearnings.length > 0 ? editingNote.keyLearnings : ['']
      );
      setUnderstanding(editingNote.understanding);
      setStudyMinutes(editingNote.studyMinutes);
      setReflection(editingNote.reflection);
      setIsBookmarked(editingNote.isBookmarked);
    } else {
      // 신규 작성 기본값 리셋
      resetForm();
    }
  }, [editingNote]);

  const resetForm = () => {
    setDate(getTodayDateString());
    setSubject('수학');
    setTopic('');
    setKeyLearnings(['', '']);
    setUnderstanding('understood');
    setStudyMinutes(60);
    setReflection('');
    setIsBookmarked(false);
  };

  // 핵심 배움 목록 항목 변경
  const handleKeyLearningChange = (index: number, value: string) => {
    const updated = [...keyLearnings];
    updated[index] = value;
    setKeyLearnings(updated);
  };

  // 핵심 배움 항목 추가
  const handleAddKeyLearning = () => {
    if (keyLearnings.length < 5) {
      setKeyLearnings([...keyLearnings, '']);
    }
  };

  // 핵심 배움 항목 삭제
  const handleRemoveKeyLearning = (index: number) => {
    if (keyLearnings.length > 1) {
      const updated = keyLearnings.filter((_, i) => i !== index);
      setKeyLearnings(updated);
    } else {
      setKeyLearnings(['']);
    }
  };

  // 빠른 템플릿 채우기 (고등학생 기숙사생 예시)
  const handleApplyTemplate = (type: 'math' | 'english' | 'korean' | 'science') => {
    if (type === 'math') {
      setSubject('수학');
      setTopic('수학 I - 지수로그함수 그래프 개형 및 최대최소');
      setKeyLearnings([
        '밑이 1보다 클 때와 0~1 사이일 때 증가/감소 방향 반대인 점 주의',
        '치환 후 t의 범위(t>0) 반드시 먼저 체크하고 문제 풀기',
      ]);
      setUnderstanding('understood');
      setStudyMinutes(60);
      setReflection('치환 범위 실수로 1문제 틀림. 시험 볼 때 형광펜으로 체크하자.');
    } else if (type === 'english') {
      setSubject('영어');
      setTopic('수능특강 15강 어법 정확성 파악');
      setKeyLearnings([
        '관계대명사 what 뒤에는 불완전한 문장, that은 완전/불완전 모두 가능',
        '동사 자리에 준동사(ing/to)가 와서 생기는 문법 오류 찾기',
      ]);
      setUnderstanding('confused');
      setStudyMinutes(45);
      setReflection('문장 구조가 길어지면 주어-동사 수일치를 놓친다. 주말에 3문장 정독하기.');
    } else if (type === 'science') {
      setSubject('과학탐구');
      setTopic('화학 I - 몰(Mole) 농도와 중화반응 양적관계');
      setKeyLearnings([
        'M = 용질의 몰수(mol) / 용액의 부피(L) 공식 기본 적용',
        '중화점에서 생성된 물 분자 수 = 반응한 H+ 또는 OH- 몰수',
      ]);
      setUnderstanding('need_review');
      setStudyMinutes(75);
      setReflection('양적관계 킬러 문제는 표를 그려서 단계별로 정리해야 헷갈리지 않는다.');
    }
  };

  // 폼 제출 처리
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 유효성 검사: 배운 내용 중 공백이 아닌 항목 필터링
    const validLearnings = keyLearnings
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (validLearnings.length === 0) {
      alert('오늘 배운 핵심 내용을 최소 1가지 이상 적어주세요!');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSave({
        date,
        subject,
        topic: topic.trim() || `${subject} 학습 기록`,
        keyLearnings: validLearnings,
        understanding,
        studyMinutes: Number(studyMinutes) || 0,
        reflection: reflection.trim(),
        isBookmarked,
      });

      setSaveSuccessNotice(true);
      setTimeout(() => setSaveSuccessNotice(false), 3000);

      if (!editingNote) {
        resetForm();
      }
    } catch (error) {
      console.error('저장 실패:', error);
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="study-note-editor"
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 transition-all"
    >
      {/* 상단 타이틀 & 모드 표시 */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <PenLine className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {editingNote ? '기록 수정하기' : '오늘 하루 3분 공부 정리'}
            </h3>
            <p className="text-xs text-slate-500">
              부담 없이 오늘 가장 기억에 남는 핵심만 가볍게 남겨보세요.
            </p>
          </div>
        </div>

        {/* 템플릿 및 취소 버튼 */}
        <div className="flex items-center gap-2">
          {!editingNote && (
            <div className="hidden sm:flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1 text-xs">
              <span className="text-slate-500 px-1.5 flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3 text-amber-500" />
                예시:
              </span>
              <button
                type="button"
                onClick={() => handleApplyTemplate('math')}
                className="px-2 py-0.5 rounded hover:bg-white text-slate-700 hover:shadow-xs transition-colors cursor-pointer"
              >
                수학
              </button>
              <button
                type="button"
                onClick={() => handleApplyTemplate('english')}
                className="px-2 py-0.5 rounded hover:bg-white text-slate-700 hover:shadow-xs transition-colors cursor-pointer"
              >
                영어
              </button>
              <button
                type="button"
                onClick={() => handleApplyTemplate('science')}
                className="px-2 py-0.5 rounded hover:bg-white text-slate-700 hover:shadow-xs transition-colors cursor-pointer"
              >
                과탐
              </button>
            </div>
          )}

          {editingNote && (
            <button
              id="cancel-edit-button"
              type="button"
              onClick={onCancelEdit}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>수정 취소</span>
            </button>
          )}
        </div>
      </div>

      {/* 성공 알림 토스트 배너 */}
      {saveSuccessNotice && (
        <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>오늘의 공부 기록이 안전하게 저장되었습니다! 기숙사 취침 전 푹 쉬세요 🌙</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* 1. 날짜 및 과목 선택 */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* 날짜 선택 */}
          <div className="sm:col-span-4">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>기록 날짜</span>
            </label>
            <input
              id="note-date-input"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
              required
            />
          </div>

          {/* 과목 칩 선택 */}
          <div className="sm:col-span-8">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              과목 선택
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SUBJECTS.map((sub) => {
                const isSelected = subject === sub.label;
                return (
                  <button
                    key={sub.label}
                    id={`subject-chip-${sub.label}`}
                    type="button"
                    onClick={() => setSubject(sub.label)}
                    className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? `${sub.color} text-white border-transparent shadow-xs scale-102`
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. 단원 및 학습 주제 */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            단원 및 학습 주제 <span className="text-slate-400 font-normal">(예: 삼각함수 배각공식, 현대시 분석)</span>
          </label>
          <input
            id="note-topic-input"
            type="text"
            placeholder="오늘 공부한 단원이나 주제를 적어주세요"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
            required
          />
        </div>

        {/* 3. 오늘 배운 핵심 내용 (1~3가지 부담 없는 짧은 불릿) */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <span>오늘 건진 핵심 1~3가지</span>
              <span className="text-indigo-600 font-semibold">*</span>
            </label>
            {keyLearnings.length < 4 && (
              <button
                type="button"
                onClick={handleAddKeyLearning}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>항목 추가</span>
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 mb-2">
            길게 쓸 필요 없어요. 나중에 복습할 때 &apos;아 이거였지!&apos; 떠오를 핵심 키워드나 개념을 적어보세요.
          </p>

          <div className="space-y-2">
            {keyLearnings.map((learning, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <input
                  id={`key-learning-input-${idx}`}
                  type="text"
                  placeholder={
                    idx === 0
                      ? '예: 2차함수 축의 방정식 공식 (-b/2a) 유도 및 활용'
                      : idx === 1
                      ? '예: 수능 필수 어휘 comprehend vs comprehensive 차이점'
                      : '예: 오늘 헷갈렸던 오답 원인'
                  }
                  value={learning}
                  onChange={(e) => handleKeyLearningChange(idx, e.target.value)}
                  className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
                />
                {keyLearnings.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveKeyLearning(idx)}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 4. 이해도 (3단계) & 공부 시간 */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1">
          {/* 이해도 선택 */}
          <div className="sm:col-span-7">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              오늘 나의 이해도
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['understood', 'confused', 'need_review'] as UnderstandingLevel[]).map(
                (level) => {
                  const cfg = UNDERSTANDING_CONFIG[level];
                  const isSelected = understanding === level;
                  return (
                    <button
                      key={level}
                      id={`understanding-btn-${level}`}
                      type="button"
                      onClick={() => setUnderstanding(level)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        isSelected
                          ? `bg-white ${cfg.border} ring-2 ring-indigo-500 shadow-xs`
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <span className="text-sm">{cfg.icon}</span>
                      <span className="text-xs font-bold text-slate-800">
                        {cfg.label}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* 공부 시간 */}
          <div className="sm:col-span-5">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>공부 시간</span>
              </span>
              <span className="text-indigo-600 font-bold">{studyMinutes}분</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.minutes}
                  id={`duration-opt-${opt.minutes}`}
                  type="button"
                  onClick={() => setStudyMinutes(opt.minutes)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                    studyMinutes === opt.minutes
                      ? 'bg-slate-900 text-white border-slate-900 font-bold'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. 오늘 하루 한 줄 소감 & 내일 다짐 */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            오늘의 한 줄 총평 / 내일 기숙사 아침 자습 다짐
          </label>
          <input
            id="note-reflection-input"
            type="text"
            placeholder="예: 룸메랑 토론하면서 공식 외우니까 훨씬 잘 됨! 내일 아침에 10분 복습하기."
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          />
        </div>

        {/* 하단 저장 버튼 & 북마크 옵션 */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
            <input
              id="note-bookmark-checkbox"
              type="checkbox"
              checked={isBookmarked}
              onChange={(e) => setIsBookmarked(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded-xs"
            />
            <span>주말 복습용으로 즐겨찾기(⭐) 표시</span>
          </label>

          <div className="flex items-center gap-2">
            {editingNote && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                취소
              </button>
            )}

            <button
              id="save-note-submit-button"
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? '저장 중...' : editingNote ? '수정 완료' : '오늘 공부 기록 저장'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
