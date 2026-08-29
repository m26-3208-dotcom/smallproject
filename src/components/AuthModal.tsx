/**
 * @file AuthModal.tsx
 * @description 로그인 및 계정 연동 모달 컴포넌트입니다.
 * 게스트 모드 및 Google 로그인(Firebase Auth TODO 연동 지점)을 지원합니다.
 */

import React, { useState } from 'react';
import { X, LogIn, User, Sparkles, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginGoogle: () => Promise<void>;
  onLoginGuest: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginGoogle,
  onLoginGuest,
}) => {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleClick = async () => {
    try {
      setLoading(true);
      await onLoginGoogle();
      onClose();
    } catch (err) {
      console.error(err);
      alert('로그인 처리 중 문제가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestClick = () => {
    onLoginGuest();
    onClose();
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 모달 타이틀 */}
        <div className="text-center mb-6 pt-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-xs">
            <LogIn className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            기숙사생 공부노트 로그인
          </h3>
          <p className="text-xs text-slate-500">
            기록한 노트를 안전하게 보관하고 다른 기기에서도 확인하세요.
          </p>
        </div>

        {/* 로그인 선택지 */}
        <div className="space-y-3">
          {/* Google 로그인 */}
          <button
            id="google-login-btn"
            type="button"
            disabled={loading}
            onClick={handleGoogleClick}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{loading ? '연결 중...' : 'Google 계정으로 계속하기'}</span>
          </button>

          {/* 게스트 모드로 시작 */}
          <button
            id="guest-mode-btn"
            type="button"
            onClick={handleGuestClick}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-slate-500" />
            <span>로그인 없이 게스트로 시작 (로컬 저장)</span>
          </button>
        </div>

        {/* 보안 안내 텍스트 */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-400 justify-center">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
          <span>Firebase Auth / LocalStorage로 안전하게 보호됩니다</span>
        </div>
      </div>
    </div>
  );
};
