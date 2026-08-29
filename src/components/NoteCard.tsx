/**
 * @file NoteCard.tsx
 * @description 저장된 하루 공부 노트를 시각적으로 깔끔하게 표시하는 카드 컴포넌트입니다.
 * 복습 편의를 위한 텍스트 복사, 즐겨찾기(북마크), 수정, 삭제 기능을 제공합니다.
 */

import React, { useState } from 'react';
import {
  Star,
  Clock,
  Calendar,
  Edit3,
  Trash2,
  Copy,
  Check,
  Quote,
  CheckCircle,
} from 'lucide-react';
import { StudyNote } from '../types';
import { SUBJECTS, UNDERSTANDING_CONFIG } from '../utils/constants';

interface NoteCardProps {
  note: StudyNote;
  onEdit: (note: StudyNote) => void;
  onDelete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onEdit,
  onDelete,
  onToggleBookmark,
}) => {
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // 해당 과목 스타일 매칭
  const subjectConfig =
    SUBJECTS.find((s) => s.label === note.subject) || SUBJECTS[7];
  const understandingConfig = UNDERSTANDING_CONFIG[note.understanding];

  // 날짜 포맷 (예: 2026. 08. 28 (금))
  const formatDate = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(
          parseInt(parts[0]),
          parseInt(parts[1]) - 1,
          parseInt(parts[2])
        );
        return new Intl.DateTimeFormat('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          weekday: 'short',
        }).format(d);
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  // 공부 내용 클립보드 복사 함수 (플래너나 카톡 전송용)
  const handleCopyNote = () => {
    const textToCopy = `[${note.date}] ${note.subject} - ${note.topic}\n` +
      `⏱️ 공부시간: ${note.studyMinutes}분 | 이해도: ${understandingConfig.label}\n` +
      `📌 오늘 배운 핵심:\n` +
      note.keyLearnings.map((k, i) => `  ${i + 1}. ${k}`).join('\n') +
      (note.reflection ? `\n💬 한줄 소감: ${note.reflection}` : '');

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id={`study-note-card-${note.id}`}
      className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all p-5 sm:p-6 flex flex-col justify-between"
    >
      <div>
        {/* 상단 메타 바 (과목, 이해도, 날짜, 북마크) */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* 과목 배지 */}
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${subjectConfig.badgeBg}`}
            >
              {note.subject}
            </span>

            {/* 이해도 배지 */}
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${understandingConfig.badge}`}
              title={understandingConfig.subLabel}
            >
              <span>{understandingConfig.icon}</span>
              <span>{understandingConfig.label}</span>
            </span>

            {/* 공부 시간 */}
            {note.studyMinutes > 0 && (
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{note.studyMinutes}분</span>
              </span>
            )}
          </div>

          {/* 우측 북마크 & 복사 */}
          <div className="flex items-center gap-1">
            <button
              id={`copy-note-btn-${note.id}`}
              onClick={handleCopyNote}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              title="노트 내용 복사하기"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>

            <button
              id={`bookmark-btn-${note.id}`}
              onClick={() => onToggleBookmark(note.id)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                note.isBookmarked
                  ? 'text-amber-500 hover:bg-amber-50'
                  : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'
              }`}
              title={note.isBookmarked ? '즐겨찾기 해제' : '주말 복습 즐겨찾기'}
            >
              <Star
                className={`w-4 h-4 ${note.isBookmarked ? 'fill-amber-400' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* 단원 및 주제 */}
        <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
          {note.topic}
        </h4>

        {/* 날짜 표시 */}
        <div className="flex items-center gap-1 text-xs text-slate-400 mb-4">
          <Calendar className="w-3 h-3" />
          <span>{formatDate(note.date)}</span>
        </div>

        {/* 핵심 배움 목록 (1~3개 불릿 포인트) */}
        <div className="space-y-2 mb-4 bg-slate-50/80 rounded-xl p-3.5 border border-slate-100">
          <p className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
            <span>오늘 건진 핵심 포인트</span>
          </p>
          <ul className="space-y-1.5">
            {note.keyLearnings.map((learning, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
              >
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="flex-1 font-medium">{learning}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 한 줄 소감 & 다짐 (있을 때만 표시) */}
        {note.reflection && (
          <div className="bg-amber-50/60 border-l-3 border-amber-400 rounded-r-xl p-3 mb-4 text-xs sm:text-sm text-slate-700 flex items-start gap-2">
            <Quote className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
            <p className="italic">{note.reflection}</p>
          </div>
        )}
      </div>

      {/* 하단 관리 버튼 (수정/삭제) */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          {note.userId === 'guest' ? '기숙사 로컬 저장' : '동기화 완료'}
        </span>

        {showDeleteConfirm ? (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-rose-600 font-medium">정말 삭제할까요?</span>
            <button
              onClick={() => onDelete(note.id)}
              className="text-xs font-bold px-2 py-1 bg-rose-600 text-white rounded-md hover:bg-rose-700 cursor-pointer"
            >
              삭제
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md hover:bg-slate-200 cursor-pointer"
            >
              취소
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <button
              id={`edit-note-btn-${note.id}`}
              onClick={() => onEdit(note)}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>수정</span>
            </button>
            <button
              id={`delete-note-btn-${note.id}`}
              onClick={() => setShowDeleteConfirm(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              title="노트 삭제"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
