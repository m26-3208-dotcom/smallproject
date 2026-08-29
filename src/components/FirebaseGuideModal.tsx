/**
 * @file FirebaseGuideModal.tsx
 * @description 초보 개발자 팀원이 Firebase 로그인 및 저장을 연동할 때 참고할 수 있는 가이드 모달입니다.
 */

import React from 'react';
import { X, Code, CheckCircle, Database, KeyRound, ArrowRight, Copy } from 'lucide-react';

interface FirebaseGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FirebaseGuideModal: React.FC<FirebaseGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="firebase-guide-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* 모달 헤더 */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                초보 개발자 팀을 위한 Firebase 연동 가이드
              </h3>
              <p className="text-xs text-slate-500">
                시니어 개발자가 미리 배치해 둔 TODO 위치와 교체 코드 요약
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 연동 가이드 본문 */}
        <div className="space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* 단계 1: Auth */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <KeyRound className="w-4 h-4 text-indigo-600" />
              <span>1. Firebase Authentication (소셜 로그인) 연동 위치</span>
            </div>
            <p className="text-slate-600 text-xs">
              <code className="bg-slate-200 px-1.5 py-0.5 rounded text-indigo-700 font-mono">
                src/services/authService.ts
              </code>
              의 TODO 주석 부분을 교체하세요.
            </p>
            <div className="bg-slate-900 text-slate-200 rounded-xl p-3 font-mono text-[11px] overflow-x-auto leading-relaxed">
              <pre>{`// Google 로그인 연동 예시
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

export const loginWithGoogle = async (): Promise<UserProfile> => {
  const auth = getAuth();
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return {
    uid: result.user.uid,
    email: result.user.email,
    displayName: result.user.displayName,
    photoURL: result.user.photoURL,
    isGuest: false,
  };
};`}</pre>
            </div>
          </div>

          {/* 단계 2: Firestore */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Database className="w-4 h-4 text-emerald-600" />
              <span>2. Cloud Firestore (노트 저장 및 조회) 연동 위치</span>
            </div>
            <p className="text-slate-600 text-xs">
              <code className="bg-slate-200 px-1.5 py-0.5 rounded text-emerald-700 font-mono">
                src/services/storageService.ts
              </code>
              내부의 <code className="font-mono">getNotes</code>, <code className="font-mono">saveNote</code>, <code className="font-mono">updateNote</code>, <code className="font-mono">deleteNote</code>에 기재된 Firestore TODO를 적용하세요.
            </p>
            <div className="bg-slate-900 text-slate-200 rounded-xl p-3 font-mono text-[11px] overflow-x-auto leading-relaxed">
              <pre>{`// 노트 저장(saveNote) 연동 예시
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const saveNote = async (noteData, userId) => {
  const db = getFirestore();
  const docRef = await addDoc(collection(db, 'studyNotes'), {
    ...noteData,
    userId: userId || 'guest',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return { ...noteData, id: docRef.id };
};`}</pre>
            </div>
          </div>

          {/* 초보 개발자를 위한 팁 */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 text-amber-900 space-y-1.5">
            <p className="font-bold text-xs flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-amber-600" />
              <span>시니어 팁: UI 레이어는 수정할 필요가 없습니다!</span>
            </p>
            <p className="text-xs text-amber-800 leading-normal">
              컴포넌트들(<code className="font-mono">NoteEditor</code>, <code className="font-mono">NoteCard</code> 등)은 이미 <code className="font-mono">storageService</code>와 <code className="font-mono">authService</code> 인터페이스에 완전히 맞추어져 있습니다. 서비스 파일 내부 함수만 Firebase SDK로 교체하면 앱 전체가 즉시 실시간 클라우드 DB로 작동합니다.
            </p>
          </div>
        </div>

        {/* 하단 닫기 */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
