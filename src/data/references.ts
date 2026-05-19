import { img } from './images';

export type Reference = {
  id: string;
  teamName: string;
  division: string;
  size: number;
  vibe: '조용한' | '활동적' | '식사 중심';
  date: string;
  budgetPerPerson: number;
  similarity: 0 | 1 | 2 | 3;
  tags: string[];
  cover: string;
  cardImages: string[];
  review: { author: string; text: string };
  slots: {
    a: { label: string; place: string; time: string };
    b?: { label: string; place: string; time: string; image: string; menu: string; price: number };
    c: { label: string; place: string; time: string; image: string; menu: string; price: number };
    d?: { label: string; place: string; time: string; image: string; menu: string; price: number };
  };
};

export const REFERENCES: Reference[] = [
  {
    id: 'r1',
    teamName: 'People팀',
    division: 'People실',
    size: 7,
    vibe: '조용한',
    date: '2026-03-21',
    budgetPerPerson: 90000,
    similarity: 3,
    tags: ['2주 안에 가능', '본부 유사', '조용한'],
    cover: img('leather', 0, 800, 600),
    cardImages: [img('leather', 1), img('wine', 1), img('korean', 0)],
    review: {
      author: '김희진 People매니저',
      text: '손으로 뭔가 만드는 동안 평소 회의에서 못 보던 면들이 보였어요. 와인까지 이어지니 자연스럽게 깊은 얘기가 나오더라구요.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '18:00 퇴근' },
      b: { label: '저녁', place: '성수 어반밀', time: '18:30 – 20:00', image: img('korean', 1), menu: '한식 코스', price: 32000 },
      c: { label: '메인 활동', place: '성수 마음공방 (가죽 공예)', time: '20:00 – 21:30', image: img('leather', 0), menu: '카드지갑 만들기', price: 38000 },
      d: { label: '애프터', place: '한남 와인바 르베르', time: '21:45 – 22:30', image: img('wine', 0), menu: '내추럴 와인', price: 20000 },
    },
  },
  {
    id: 'r2',
    teamName: 'Brand 1팀',
    division: 'Brand Marketing실',
    size: 8,
    vibe: '활동적',
    date: '2026-04-04',
    budgetPerPerson: 70000,
    similarity: 1,
    tags: ['이번 주 인기', '활동적'],
    cover: img('boardgame', 0, 800, 600),
    cardImages: [img('boardgame', 1), img('bar', 1), img('korean', 2)],
    review: {
      author: '박지선 브랜드매니저',
      text: '머리 식히기엔 보드게임이 최고예요. 위스키바 옮겨서 마무리한 게 신의 한수.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '19:00 퇴근' },
      b: { label: '저녁', place: '성수 화로상회', time: '19:30 – 21:00', image: img('korean', 2), menu: '숙성 한우', price: 38000 },
      c: { label: '메인 활동', place: '성수 보드게임 라운지 P', time: '21:00 – 22:30', image: img('boardgame', 0), menu: '단체룸 대관', price: 18000 },
      d: { label: '애프터', place: '성수 위스키바 노트', time: '22:30 – 23:30', image: img('bar', 0), menu: '위스키 페어링', price: 14000 },
    },
  },
  {
    id: 'r3',
    teamName: 'Tech플랫폼팀',
    division: '엔지니어링본부',
    size: 6,
    vibe: '활동적',
    date: '2026-02-15',
    budgetPerPerson: 180000,
    similarity: 0,
    tags: ['1박 2일'],
    cover: img('picnic', 0, 800, 600),
    cardImages: [img('picnic', 1), img('cafe', 0), img('korean', 3)],
    review: {
      author: '이주환 테크리드',
      text: '양양 1박. 코드 얘기는 한마디도 안 했는데 그게 진짜 회식이라는 걸 알았네요.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '15:00 출발' },
      c: { label: '메인 활동', place: '양양 서피비치', time: '17:00 – 다음날 11:00', image: img('picnic', 0), menu: '서핑 클래스 + 펜션', price: 120000 },
      d: { label: '저녁', place: '양양 송이마을', time: '19:00 – 21:00', image: img('korean', 3), menu: '송이 한정식', price: 45000 },
    },
  },
  {
    id: 'r4',
    teamName: 'AI연구소 LLM팀',
    division: 'AI연구원',
    size: 12,
    vibe: '식사 중심',
    date: '2026-04-18',
    budgetPerPerson: 95000,
    similarity: 2,
    tags: ['12인 가능', '식사 중심'],
    cover: img('korean', 0, 800, 600),
    cardImages: [img('korean', 0), img('wine', 2), img('cafe', 2)],
    review: {
      author: '정세영 LLM리드',
      text: '한정식에서 와인페어링까지. 다음날 오전 미팅 잡지 마세요.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '18:30 퇴근' },
      b: { label: '저녁', place: '북촌 소설한식', time: '19:00 – 21:00', image: img('korean', 0), menu: '제철 한정식', price: 65000 },
      c: { label: '메인 활동', place: '북촌 와인 페어링 룸', time: '21:00 – 21:15', image: img('wine', 4), menu: '식후 와인 5종 페어링', price: 0 },
      d: { label: '애프터', place: '청담 와인페어 38', time: '21:15 – 23:00', image: img('wine', 2), menu: '와인 페어링', price: 30000 },
    },
  },
  {
    id: 'r5',
    teamName: 'UX리서치팀',
    division: '디자인본부',
    size: 9,
    vibe: '조용한',
    date: '2026-03-28',
    budgetPerPerson: 60000,
    similarity: 3,
    tags: ['본부 유사', '예산 5만원대'],
    cover: img('picnic', 1, 800, 600),
    cardImages: [img('picnic', 2), img('wine', 3), img('cafe', 1)],
    review: {
      author: '윤하늘 UX리드',
      text: '한강에서 케이터링. 비 올까봐 조마조마했는데 그게 또 추억.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '18:00 퇴근' },
      c: { label: '메인 활동', place: '반포 한강공원 피크닉존', time: '19:00 – 21:30', image: img('picnic', 0), menu: '케이터링 + 와인', price: 42000 },
      d: { label: '애프터', place: '반포 한강 카페 더블루', time: '21:45 – 22:30', image: img('cafe', 1), menu: '디저트 + 음료', price: 12000 },
    },
  },
  {
    id: 'r6',
    teamName: 'Finance팀',
    division: 'CFO실',
    size: 11,
    vibe: '식사 중심',
    date: '2026-05-02',
    budgetPerPerson: 55000,
    similarity: 1,
    tags: ['예산 5만원대', '단체 가능'],
    cover: img('korean', 4, 800, 600),
    cardImages: [img('korean', 4), img('cafe', 3)],
    review: {
      author: '한도현 재무리드',
      text: '광장시장 빈대떡 투어 + 양조장 견학. 진하게 한 잔씩.',
    },
    slots: {
      a: { label: 'SKT타워', place: '서울 중구 을지로 65', time: '18:30 퇴근' },
      b: { label: '저녁', place: '광장시장 박가네 빈대떡', time: '19:00 – 20:30', image: img('korean', 4), menu: '빈대떡 + 막걸리', price: 18000 },
      c: { label: '메인 활동', place: '을지로 막걸리 양조장 투어', time: '20:45 – 22:00', image: img('bar', 2), menu: '시장·양조장 도보 투어', price: 15000 },
      d: { label: '애프터', place: '을지로 노가리 골목', time: '22:00 – 22:30', image: img('korean', 4), menu: '맥주 + 노가리', price: 12000 },
    },
  },
];
