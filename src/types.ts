/**
 * @file types.ts
 * @description 하루마무리 공부노트 웹앱의 전역 타입 정의 파일입니다.
 * 초보 개발자도 쉽게 데이터 구조를 파악할 수 있도록 상세한 주석이 포함되어 있습니다.
 */

// 과목 종류 정의
export type SubjectType =
  | '국어'
  | '수학'
  | '영어'
  | '한국사'
  | '사회탐구'
  | '과학탐구'
  | '정보/코딩'
  | '기타';

// 이해도 / 복습 필요도 (3단계)
export type UnderstandingLevel = 'understood' | 'confused' | 'need_review';

// 하루 공부 기록 노트 인터페이스
export interface StudyNote {
  id: string; // 고유 ID (로컬: crypto.randomUUID(), Firebase: Firestore doc.id)
  userId?: string; // 작성자 ID (Firebase Auth 연동 시 사용될 필드)
  date: string; // 기록 날짜 (YYYY-MM-DD)
  subject: SubjectType; // 과목
  topic: string; // 학습 단원/주제 (예: 삼각함수 덧셈정리, 문학 현대시 분석)
  keyLearnings: string[]; // 오늘 배운 핵심 내용 (1~3개 요약)
  understanding: UnderstandingLevel; // 이해도
  studyMinutes: number; // 공부한 시간 (분 단위)
  reflection: string; // 오늘 하루 마무리 한 줄 소감 / 내일 다짐
  isBookmarked: boolean; // 중요/주말 복습용 즐겨찾기 여부
  createdAt: number; // 생성 시각 타임스탬프
  updatedAt: number; // 수정 시각 타임스탬프
}

// 사용자 프로필 인터페이스
export interface UserProfile {
  uid: string; // 사용자 고유 식별자 (Firebase Auth uid)
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isGuest: boolean; // 게스트 모드 여부
}

// 필터 및 검색 옵션
export interface FilterOptions {
  subject: SubjectType | '전체';
  understanding: UnderstandingLevel | '전체';
  searchQuery: string;
  onlyBookmarked: boolean;
  startDate?: string;
  endDate?: string;
}

// 통계 데이터 인터페이스
export interface StudyStats {
  totalNotes: number; // 총 기록 개수
  currentStreak: number; // 현재 연속 기록 일수
  totalStudyMinutes: number; // 총 누적 공부 시간 (분)
  subjectCounts: Record<SubjectType, number>; // 과목별 기록 수
  todayRecorded: boolean; // 오늘 기록 완료 여부
}
