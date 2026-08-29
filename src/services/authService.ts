/**
 * @file authService.ts
 * @description 사용자 인증(로그인, 로그아웃, 상태 관리)을 담당하는 서비스 모듈입니다.
 * 
 * 💡 [초보 개발자를 위한 유지보수 안내]:
 * 현재는 로컬 브라우저 상태를 이용한 게스트 모드로 동작합니다.
 * 실제 Firebase Authentication을 도입할 때는 아래 각 TODO 주석에 기재된 코드로 교체하시면 됩니다.
 */

import { UserProfile } from '../types';

const STORAGE_AUTH_KEY = 'dorm_study_user';

// 기본 게스트 유저 생성 함수
export const createGuestUser = (): UserProfile => {
  return {
    uid: 'guest_' + Math.random().toString(36).substring(2, 9),
    email: 'guest@student.hs.kr',
    displayName: '기숙사 열공생',
    photoURL: null,
    isGuest: true,
  };
};

/**
 * 현재 로그인된 사용자 정보 가져오기
 */
export const getCurrentUser = (): UserProfile | null => {
  // TODO: [Firebase Auth 연동] 
  // 실제 Firebase 적용 시:
  // import { getAuth } from 'firebase/auth';
  // const auth = getAuth();
  // if (!auth.currentUser) return null;
  // return {
  //   uid: auth.currentUser.uid,
  //   email: auth.currentUser.email,
  //   displayName: auth.currentUser.displayName || '기숙사생',
  //   photoURL: auth.currentUser.photoURL,
  //   isGuest: false,
  // };

  const saved = localStorage.getItem(STORAGE_AUTH_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  }
  return null;
};

/**
 * 게스트로 시작하기 (로그인 없이 바로 사용)
 */
export const loginAsGuest = (): UserProfile => {
  const guestUser = createGuestUser();
  localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(guestUser));
  return guestUser;
};

/**
 * Google 소셜 로그인 처리 함수
 */
export const loginWithGoogle = async (): Promise<UserProfile> => {
  // TODO: [Firebase Auth 연동] 
  // 실제 Firebase Google 로그인 연동 시:
  // import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
  // const auth = getAuth();
  // const provider = new GoogleAuthProvider();
  // const result = await signInWithPopup(auth, provider);
  // const user = result.user;
  // return {
  //   uid: user.uid,
  //   email: user.email,
  //   displayName: user.displayName || '기숙사생',
  //   photoURL: user.photoURL,
  //   isGuest: false,
  // };

  // 임시 시뮬레이션: 0.5초 후 가상 구글 로그인 프로필 생성
  await new Promise((resolve) => setTimeout(resolve, 500));
  const mockUser: UserProfile = {
    uid: 'google_user_101',
    email: 'dorm_student@school.hs.kr',
    displayName: '김기숙 (고2)',
    photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    isGuest: false,
  };
  localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(mockUser));
  return mockUser;
};

/**
 * 로그아웃 처리 함수
 */
export const logout = async (): Promise<void> => {
  // TODO: [Firebase Auth 연동]
  // 실제 Firebase 연동 시:
  // import { getAuth, signOut } from 'firebase/auth';
  // const auth = getAuth();
  // await signOut(auth);

  localStorage.removeItem(STORAGE_AUTH_KEY);
};
