export type Slot = {
  id: string;
  label: string;
  date: string; // "5/29 (금)"
  time: string; // "18:30 – 22:30"
};

// 시나리오 단일 소스: 데모 일정과 마감 라벨
export const EVENT_DATE_LABEL = '5/29 (금)';
export const EVENT_TIME_LABEL = '18:30 – 22:30';
export const EVENT_FULL_LABEL = `${EVENT_DATE_LABEL} ${EVENT_TIME_LABEL}`;
export const EVENT_DATE_LONG = '2026년 5월 29일 (금)';
export const POLL_WINDOW_LABEL = '5/25 (월) – 5/31 (일)';
export const POLL_DEADLINE_LABEL = '5/27 (수) 오후 3:24';
export const POLL_DEADLINE_COUNTDOWN = '47:12:30';

export const POLL_SLOTS: Slot[] = [
  { id: 's1', label: '슬롯 1', date: '5/29 (금)', time: '18:30 – 22:30' },
  { id: 's2', label: '슬롯 2', date: '5/30 (토)', time: '17:00 – 21:00' },
  { id: 's3', label: '슬롯 3', date: '6/2 (화)', time: '19:00 – 23:00' },
  { id: 's4', label: '슬롯 4', date: '6/5 (금)', time: '18:30 – 22:30' },
];

export type DietaryOption = '없음' | '비건' | '베지테리언' | '갑각류 알레르기' | '글루텐 알레르기' | '견과류 알레르기';
export const DIETARY_OPTIONS: DietaryOption[] = ['없음', '비건', '베지테리언', '갑각류 알레르기', '글루텐 알레르기', '견과류 알레르기'];

// Pre-baked poll responses for the demo. (Member index → answers)
export type PollResponse = {
  memberIndex: number;
  availability: Record<string, boolean>;
  dietary: DietaryOption[];
  respondedAt: number; // ms offset
};

export const POLL_RESPONSES: PollResponse[] = [
  { memberIndex: 0, availability: { s1: true, s2: true, s3: false, s4: true }, dietary: ['없음'], respondedAt: 800 },
  { memberIndex: 2, availability: { s1: true, s2: false, s3: true, s4: true }, dietary: ['없음'], respondedAt: 1500 },
  { memberIndex: 4, availability: { s1: true, s2: true, s3: false, s4: false }, dietary: ['비건'], respondedAt: 2400 },
  { memberIndex: 1, availability: { s1: true, s2: true, s3: true, s4: true }, dietary: ['없음'], respondedAt: 3300 },
  { memberIndex: 7, availability: { s1: true, s2: false, s3: false, s4: true }, dietary: ['없음'], respondedAt: 4100 },
  { memberIndex: 6, availability: { s1: true, s2: true, s3: true, s4: false }, dietary: ['갑각류 알레르기'], respondedAt: 5000 },
  { memberIndex: 8, availability: { s1: true, s2: false, s3: false, s4: true }, dietary: ['없음'], respondedAt: 5900 },
  { memberIndex: 3, availability: { s1: true, s2: true, s3: false, s4: false }, dietary: ['없음'], respondedAt: 6700 },
  { memberIndex: 9, availability: { s1: true, s2: true, s3: true, s4: true }, dietary: ['없음'], respondedAt: 7600 },
  { memberIndex: 5, availability: { s1: true, s2: false, s3: false, s4: true }, dietary: ['없음'], respondedAt: 8400 },
];

export const BEST_SLOT_ID = 's1'; // 10/10 가능
