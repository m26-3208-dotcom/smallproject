/**
 * @file constants.ts
 * @description 과목별 색상, 이해도 라벨, 기본값 등 상수 정의 파일입니다.
 */

import { SubjectType, UnderstandingLevel } from '../types';

export const SUBJECTS: { label: SubjectType; color: string; badgeBg: string; text: string; border: string }[] = [
  { label: '국어', color: 'bg-rose-500', badgeBg: 'bg-rose-50 text-rose-700 border-rose-200', text: 'text-rose-600', border: 'border-rose-500' },
  { label: '수학', color: 'bg-indigo-500', badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200', text: 'text-indigo-600', border: 'border-indigo-500' },
  { label: '영어', color: 'bg-amber-500', badgeBg: 'bg-amber-50 text-amber-700 border-amber-200', text: 'text-amber-600', border: 'border-amber-500' },
  { label: '한국사', color: 'bg-orange-500', badgeBg: 'bg-orange-50 text-orange-700 border-orange-200', text: 'text-orange-600', border: 'border-orange-500' },
  { label: '사회탐구', color: 'bg-emerald-500', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'text-emerald-600', border: 'border-emerald-500' },
  { label: '과학탐구', color: 'bg-cyan-500', badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200', text: 'text-cyan-600', border: 'border-cyan-500' },
  { label: '정보/코딩', color: 'bg-purple-500', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200', text: 'text-purple-600', border: 'border-purple-500' },
  { label: '기타', color: 'bg-slate-500', badgeBg: 'bg-slate-50 text-slate-700 border-slate-200', text: 'text-slate-600', border: 'border-slate-500' },
];

export const UNDERSTANDING_CONFIG: Record<
  UnderstandingLevel,
  { label: string; subLabel: string; badge: string; icon: string; border: string }
> = {
  understood: {
    label: '이해 완료',
    subLabel: '개념이 확실히 머릿속에 정돈됨',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: '✨',
    border: 'border-emerald-500',
  },
  confused: {
    label: '조금 아리송함',
    subLabel: '문제 풀며 선지가 헷갈림',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: '🤔',
    border: 'border-amber-500',
  },
  need_review: {
    label: '주말 재복습 필수',
    subLabel: '공식/개념 다시 꼼꼼히 봐야 함',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: '🚨',
    border: 'border-rose-500',
  },
};

export const QUICK_DURATION_OPTIONS = [
  { label: '20분', minutes: 20 },
  { label: '30분', minutes: 30 },
  { label: '45분', minutes: 45 },
  { label: '60분', minutes: 60 },
  { label: '90분', minutes: 90 },
  { label: '120분+', minutes: 120 },
];
