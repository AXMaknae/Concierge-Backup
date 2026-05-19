export type Member = {
  name: string;
  role: string;
  emoji: string;
  vegan?: boolean;
  shellfish?: boolean;
};

export const TEAM: {
  name: string;
  shortName: string;
  size: number;
  home: { label: string; address: string };
  members: Member[];
} = {
  name: 'SKT 디자인본부 프로덕트디자인팀',
  shortName: '프로덕트디자인팀',
  size: 10,
  home: {
    label: 'SKT타워',
    address: '서울 중구 을지로 65',
  },
  members: [
    { name: '김민지', role: '팀장', emoji: '🌿' },
    { name: '박서준', role: '시니어', emoji: '🪴' },
    { name: '이지현', role: '시니어', emoji: '🍵' },
    { name: '정우성', role: '주니어', emoji: '🌱' },
    { name: '최예린', role: '주니어', emoji: '🌼', vegan: true },
    { name: '강도윤', role: '주니어', emoji: '🍶' },
    { name: '한지수', role: '주니어', emoji: '🍃', shellfish: true },
    { name: '오현우', role: '주니어', emoji: '🌾' },
    { name: '윤서연', role: '리서처', emoji: '🌻' },
    { name: '문태현', role: '리서처', emoji: '🪵' },
  ],
};
