/**
 * @file storageService.ts
 * @description 하루 공부 노트 데이터의 조회, 생성, 수정, 삭제, 북마크 토글을 처리하는 서비스 모듈입니다.
 * 
 * 💡 [초보 개발자를 위한 유지보수 안내]:
 * 현재는 브라우저 localStorage를 활용해 데이터를 안전하게 보관합니다.
 * 실제 Firebase Cloud Firestore를 적용할 때는 각 함수 내부의 TODO 주석 가이드를 참고하여
 * Firebase SDK 메소드(`collection`, `getDocs`, `addDoc`, `updateDoc`, `deleteDoc` 등)로 교체하시면 됩니다.
 */

import { StudyNote, SubjectType, StudyStats } from '../types';

const STORAGE_NOTES_KEY = 'dorm_study_notes_v1';

// 오늘 날짜 문자열 반환 유틸 (YYYY-MM-DD)
export const getTodayDateString = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 어제 날짜 문자열 반환 유틸
export const getYesterdayDateString = (): string => {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 초기 예시 데이터 (고등학생 기숙사 생활 맞춤형 실전 예시)
const INITIAL_DEMO_NOTES: StudyNote[] = [
  {
    id: 'demo_note_1',
    userId: 'guest',
    date: getTodayDateString(),
    subject: '수학',
    topic: '수학 II - 삼각함수의 덧셈정리 및 배각공식',
    keyLearnings: [
      'sin(α+β) = sinα cosβ + cosα sinβ 부호 주의하기',
      '탄젠트 공식 tan(2θ) = 2tanθ / (1 - tan²θ) 유도과정 익힘',
      '수능 기출 3점 문항 5개 풀고 오답 2개 정리 완료',
    ],
    understanding: 'understood',
    studyMinutes: 70,
    reflection: '점호 전 마지막 20분 동안 공식 안 보고 백지에 써보니 잘 외워졌다!',
    isBookmarked: true,
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    updatedAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: 'demo_note_2',
    userId: 'guest',
    date: getTodayDateString(),
    subject: '영어',
    topic: '수능특강 12강 빈칸추론 & 어휘',
    keyLearnings: [
      'comprehend vs comprehensive (이해하다 vs 포괄적인) 구별',
      '글의 핵심 전환어 However, Nevertheless 뒤 문장이 주제문',
    ],
    understanding: 'confused',
    studyMinutes: 45,
    reflection: '주제 파악은 되는데 선지 해석에서 자꾸 헷갈린다. 내일 아침 자습시간에 4번 문항 다시보기.',
    isBookmarked: false,
    createdAt: Date.now() - 1000 * 60 * 60 * 4,
    updatedAt: Date.now() - 1000 * 60 * 60 * 4,
  },
  {
    id: 'demo_note_3',
    userId: 'guest',
    date: getYesterdayDateString(),
    subject: '과학탐구',
    topic: '물리학 I - 뉴턴 역학 3법칙과 운동량 보존',
    keyLearnings: [
      '외력이 0일 때 계 전체의 운동량 총합은 항상 보존됨',
      '충격량 I = F·Δt = 운동량의 변화량 Δp 관계 공식 정리',
      '기숙사 룸메이트에게 설명해주면서 개념 확실히 잡힘',
    ],
    understanding: 'understood',
    studyMinutes: 60,
    reflection: '친구한테 설명해주니까 내가 어느 부분을 모르는지 바로 파악됨!',
    isBookmarked: true,
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
    updatedAt: Date.now() - 1000 * 60 * 60 * 26,
  },
];

/**
 * 저장소 초기화 및 모든 노트 불러오기
 */
export const getNotes = async (userId?: string): Promise<StudyNote[]> => {
  // TODO: [Firebase Firestore 연동]
  // 실제 Firestore 적용 시:
  // import { getFirestore, collection, query, where, orderBy, getDocs } from 'firebase/firestore';
  // const db = getFirestore();
  // const notesRef = collection(db, 'studyNotes');
  // const q = userId 
  //   ? query(notesRef, where('userId', '==', userId), orderBy('date', 'desc'), orderBy('createdAt', 'desc'))
  //   : query(notesRef, orderBy('date', 'desc'), orderBy('createdAt', 'desc'));
  // const snapshot = await getDocs(q);
  // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StudyNote));

  try {
    const raw = localStorage.getItem(STORAGE_NOTES_KEY);
    if (!raw) {
      // 최초 실행 시 예시 데이터 자동 적재
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(INITIAL_DEMO_NOTES));
      return INITIAL_DEMO_NOTES;
    }
    const notes: StudyNote[] = JSON.parse(raw);
    // 최신 날짜 및 최신 생성순 정렬
    return notes.sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return b.createdAt - a.createdAt;
    });
  } catch (err) {
    console.error('노트 불러오기 실패:', err);
    return [];
  }
};

/**
 * 새 공부 노트 저장하기
 */
export const saveNote = async (
  noteData: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>,
  userId?: string
): Promise<StudyNote> => {
  const newNote: StudyNote = {
    ...noteData,
    id: 'note_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    userId: userId || 'guest',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  // TODO: [Firebase Firestore 연동]
  // 실제 Firestore 저장 시:
  // import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
  // const db = getFirestore();
  // const docRef = await addDoc(collection(db, 'studyNotes'), {
  //   ...noteData,
  //   userId: userId || 'guest',
  //   createdAt: serverTimestamp(),
  //   updatedAt: serverTimestamp(),
  // });
  // return { ...newNote, id: docRef.id };

  const currentNotes = await getNotes(userId);
  const updatedNotes = [newNote, ...currentNotes];
  localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(updatedNotes));
  return newNote;
};

/**
 * 기존 노트 수정하기
 */
export const updateNote = async (
  id: string,
  updates: Partial<Omit<StudyNote, 'id' | 'createdAt'>>
): Promise<StudyNote | null> => {
  // TODO: [Firebase Firestore 연동]
  // 실제 Firestore 수정 시:
  // import { getFirestore, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
  // const db = getFirestore();
  // const noteRef = doc(db, 'studyNotes', id);
  // await updateDoc(noteRef, {
  //   ...updates,
  //   updatedAt: serverTimestamp(),
  // });

  const currentNotes = await getNotes();
  const index = currentNotes.findIndex((n) => n.id === id);
  if (index === -1) return null;

  const updated: StudyNote = {
    ...currentNotes[index],
    ...updates,
    updatedAt: Date.now(),
  };

  currentNotes[index] = updated;
  localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(currentNotes));
  return updated;
};

/**
 * 노트 삭제하기
 */
export const deleteNote = async (id: string): Promise<boolean> => {
  // TODO: [Firebase Firestore 연동]
  // 실제 Firestore 삭제 시:
  // import { getFirestore, doc, deleteDoc } from 'firebase/firestore';
  // const db = getFirestore();
  // await deleteDoc(doc(db, 'studyNotes', id));

  const currentNotes = await getNotes();
  const filtered = currentNotes.filter((n) => n.id !== id);
  localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(filtered));
  return true;
};

/**
 * 북마크(중요/복습표시) 토글
 */
export const toggleBookmark = async (id: string): Promise<boolean> => {
  const currentNotes = await getNotes();
  const target = currentNotes.find((n) => n.id === id);
  if (!target) return false;

  const updatedBookmark = !target.isBookmarked;
  await updateNote(id, { isBookmarked: updatedBookmark });
  return updatedBookmark;
};

/**
 * 연속 기록 일수(스트릭) 및 학습 통계 계산 함수
 */
export const calculateStats = (notes: StudyNote[]): StudyStats => {
  const subjectCounts: Record<SubjectType, number> = {
    '국어': 0,
    '수학': 0,
    '영어': 0,
    '한국사': 0,
    '사회탐구': 0,
    '과학탐구': 0,
    '정보/코딩': 0,
    '기타': 0,
  };

  let totalStudyMinutes = 0;
  const uniqueDates = new Set<string>();

  notes.forEach((note) => {
    if (subjectCounts[note.subject] !== undefined) {
      subjectCounts[note.subject]++;
    } else {
      subjectCounts['기타']++;
    }
    totalStudyMinutes += note.studyMinutes || 0;
    uniqueDates.add(note.date);
  });

  const todayStr = getTodayDateString();
  const todayRecorded = uniqueDates.has(todayStr);

  // 연속 기록 스트릭 계산
  let streak = 0;
  const sortedDates = Array.from(uniqueDates).sort().reverse();

  if (sortedDates.length > 0) {
    const checkDate = new Date();
    // 만약 오늘 아직 안 썼다면 어제부터 연속 기록 체크
    if (!todayRecorded) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
      const year = checkDate.getFullYear();
      const month = String(checkDate.getMonth() + 1).padStart(2, '0');
      const day = String(checkDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;

      if (uniqueDates.has(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  }

  return {
    totalNotes: notes.length,
    currentStreak: streak,
    totalStudyMinutes,
    subjectCounts,
    todayRecorded,
  };
};
