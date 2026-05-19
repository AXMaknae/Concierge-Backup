import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useFlow } from '@/flow/FlowContext';
import { TEAM } from '@/data/team';
import { C_CANDIDATES, B_CANDIDATES, D_CANDIDATES } from '@/data/candidates';
import { EVENT_FULL_LABEL } from '@/data/poll';
import { Img, Badge, Button, Card } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import {
  IconArrowRight,
  IconPlay,
  IconPause,
  IconTrash,
  IconSend,
  IconStar,
  IconCheck,
  IconClose,
  IconSparkles,
} from '@/components/Icon';
import { img } from '@/data/images';

// ─── Scrapbook section types ─────────────────────────────────────────
type Section =
  | { kind: 'brief'; id: string }
  | { kind: 'insta'; id: string; tag: string; theme: Parameters<typeof img>[0] }
  | { kind: 'naver'; id: string; title: string; cands: 'C' | 'B' | 'D' }
  | { kind: 'map'; id: string; title: string; pins: { id: string; name: string; walk: string; area: string }[] }
  | { kind: 'youtube'; id: string; title: string; theme: Parameters<typeof img>[0]; videos: { title: string; channel: string; views: string; dur: string }[] }
  | { kind: 'filter'; id: string; title: string; cands: 'C' | 'B' | 'D'; dropIds: string[] }
  | { kind: 'shortlist'; id: string; title: string; ids: string[]; cands: 'C' | 'B' | 'D' };

type ChatMsg =
  | { role: 'agent'; text: string; typing?: boolean }
  | { role: 'user'; text: string };

type Event = { chat?: string; section?: Section; duration: number };

// ─── Event timeline for the demo scenario ────────────────────────────
const EVENTS: Event[] = [
  { chat: '조건부터 정리할게요.', duration: 600 },
  { section: { kind: 'brief', id: 'brief' }, duration: 1400 },

  { chat: '비슷한 분위기의 자리들을 인스타그램에서 보고 있어요. "#성수공방" 후기가 600건 정도 있네요.', duration: 1600 },
  { section: { kind: 'insta', id: 'insta-1', tag: '#성수공방 #한남공방 #조용한회식', theme: 'pottery' }, duration: 1600 },

  { chat: '본근무지 30분 이내에서 단체 가능한 활동 후보를 모았어요. 총 15곳.', duration: 1400 },
  { section: { kind: 'naver', id: 'naver-c', title: 'C · 메인 활동 후보 (15)', cands: 'C' }, duration: 1800 },

  { chat: '동선이 길어지면 피로해지니까 지도로 펼쳐볼게요.', duration: 1400 },
  {
    section: {
      kind: 'map',
      id: 'map-c',
      title: 'SKT타워 기준 동선',
      pins: [
        { id: 'c1', name: '성수 마음공방', walk: '20분', area: '성수' },
        { id: 'c3', name: '성수 가죽공방 LOOM', walk: '22분', area: '성수' },
        { id: 'c2', name: '한남 센티드아워', walk: '25분', area: '한남' },
        { id: 'c4', name: '한남 리움', walk: '24분', area: '한남' },
        { id: 'c5', name: '강남 BLINK', walk: '35분', area: '강남' },
      ],
    },
    duration: 1800,
  },

  { chat: '유튜브 후기도 빠르게 훑어볼게요.', duration: 1200 },
  {
    section: {
      kind: 'youtube',
      id: 'yt-1',
      title: '관련 유튜브 후기',
      theme: 'pottery',
      videos: [
        { title: '[브이로그] 디자인팀 회식 - 성수 도자기 공방', channel: '디자인 일상', views: '4.2만', dur: '8:14' },
        { title: '서울 단체 공방 BEST 5 (회식 추천)', channel: '서울 어디갈래', views: '12.8만', dur: '11:02' },
        { title: '성수동 가죽공방 LOOM 후기 - 회사 사람들이랑 다녀온', channel: 'mooncast', views: '2.1만', dur: '6:45' },
      ],
    },
    duration: 1800,
  },

  { chat: 'Poll 응답과 예산·성향 조건으로 필터링할게요. 빠질 곳들을 정리해요.', duration: 1600 },
  {
    section: {
      kind: 'filter',
      id: 'filter-c',
      title: 'C 필터링 통과 결과',
      cands: 'C',
      dropIds: ['c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15'],
    },
    duration: 2400,
  },

  { chat: 'C 후보 3곳을 추렸어요.', duration: 1200 },
  { section: { kind: 'shortlist', id: 'sl-c', title: 'C 숏리스트 · 메인 활동', ids: ['c1', 'c3', 'c2'], cands: 'C' }, duration: 1600 },

  // B phase
  { chat: '저녁(B)은 메인 활동 근처 성수 한식당으로 보고 있어요. 비건·갑각류 알레르기 케어 가능한 곳만.', duration: 1800 },
  { section: { kind: 'naver', id: 'naver-b', title: 'B · 저녁 식사 후보 (성수, 5곳)', cands: 'B' }, duration: 1600 },
  {
    section: {
      kind: 'filter',
      id: 'filter-b',
      title: 'B 필터링 통과 결과',
      cands: 'B',
      dropIds: ['b3', 'b4'],
    },
    duration: 2000,
  },
  { section: { kind: 'shortlist', id: 'sl-b', title: 'B 숏리스트 · 저녁 식사', ids: ['b1', 'b2', 'b5'], cands: 'B' }, duration: 1400 },

  // D phase
  { chat: '애프터(D)는 한남에서. 조용히 이야기 이어가기 좋은 곳.', duration: 1500 },
  { section: { kind: 'naver', id: 'naver-d', title: 'D · 애프터 후보 (한남, 4곳)', cands: 'D' }, duration: 1600 },
  {
    section: {
      kind: 'filter',
      id: 'filter-d',
      title: 'D 필터링 통과 결과',
      cands: 'D',
      dropIds: ['d2', 'd4'],
    },
    duration: 1800,
  },
  { section: { kind: 'shortlist', id: 'sl-d', title: 'D 숏리스트 · 애프터', ids: ['d1', 'd3'], cands: 'D' }, duration: 1400 },

  { chat: '정리됐어요. C 후보부터 골라볼까요?', duration: 1600 },
];

export function S6Reasoning() {
  const { goto, state } = useFlow();
  const [eventIdx, setEventIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chat, setChat] = useState<ChatMsg[]>([
    { role: 'agent', text: '안녕하세요. Poll 결과 잘 받았어요. 이제부터 후보를 찾기 시작할게요.' },
  ]);
  const [sections, setSections] = useState<Section[]>([]);
  const [trashed, setTrashed] = useState<Set<string>>(new Set());
  const [chatInput, setChatInput] = useState('');
  const scrapbookRef = useRef<HTMLDivElement>(null);

  // Drive playback
  useEffect(() => {
    if (paused || eventIdx >= EVENTS.length) return;
    const ev = EVENTS[eventIdx];
    if (ev.chat) setChat((c) => [...c, { role: 'agent', text: ev.chat! }]);
    if (ev.section) setSections((s) => [...s, ev.section!]);
    const t = setTimeout(() => setEventIdx((i) => i + 1), ev.duration);
    return () => clearTimeout(t);
  }, [eventIdx, paused]);

  // Auto scroll scrapbook when new section appears
  useEffect(() => {
    if (!scrapbookRef.current) return;
    const el = scrapbookRef.current;
    setTimeout(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }), 60);
  }, [sections.length]);

  // Auto advance to S7 after final event
  useEffect(() => {
    if (eventIdx >= EVENTS.length && !paused) {
      const t = setTimeout(() => goto('S7-1'), 1800);
      return () => clearTimeout(t);
    }
  }, [eventIdx, paused, goto]);

  // Trash handler — applies anywhere in scrapbook
  const onTrash = useCallback(
    (id: string, name: string) => {
      setTrashed((s) => new Set(s).add(id));
      setChat((c) => [
        ...c,
        { role: 'user', text: `'${name}' 빼줘` },
        { role: 'agent', text: '확인했어요. 후보에서 빼고 계속할게요.' },
      ]);
    },
    [setTrashed, setChat]
  );

  const onSubmitChat = useCallback(() => {
    if (!chatInput.trim()) return;
    const txt = chatInput.trim();
    setChat((c) => [
      ...c,
      { role: 'user', text: txt },
      { role: 'agent', text: '알겠어요. 해당 조건을 반영해서 계속 진행할게요.' },
    ]);
    setChatInput('');
  }, [chatInput]);

  const progress = Math.min(100, (eventIdx / EVENTS.length) * 100);
  const done = eventIdx >= EVENTS.length;

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        right={
          <>
            <Badge tone="brand">Concierge Agent가 작업 중</Badge>
            <Button size="sm" variant={paused ? 'primary' : 'weak'} onClick={() => setPaused((p) => !p)}>
              {paused ? <><IconPlay size={12} /> 재생</> : <><IconPause size={12} /> 일시정지</>}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => goto('S7-1')}>건너뛰기</Button>
          </>
        }
      />

      <div className="h-1 bg-ink-100">
        <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} className="h-full bg-brand-500" />
      </div>

      <div className="max-w-[1440px] mx-auto grid grid-cols-[420px_1fr] h-[calc(100vh-61px)]">
        {/* LEFT — Chat */}
        <aside className="bg-white border-r border-ink-200 flex flex-col">
          <div className="px-5 py-4 border-b border-ink-100">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-[10px] bg-brand-500 text-white flex items-center justify-center">
                <IconSparkles size={16} />
              </div>
              <div>
                <div className="text-[14px] font-bold text-ink-900">Concierge Agent</div>
                <div className="text-[11px] text-ink-500">{done ? '준비 완료' : '추론 중…'}</div>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            <AnimatePresence initial={false}>
              {chat.map((m, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-[14px] text-[13.5px] leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-brand-500 text-white rounded-br-[4px]'
                        : 'bg-ink-100 text-ink-800 rounded-bl-[4px]'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {!done && !paused && (
                <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-ink-100 rounded-[14px] rounded-bl-[4px] px-3.5 py-2.5 flex items-center gap-1">
                    <Dot delay={0} />
                    <Dot delay={0.15} />
                    <Dot delay={0.3} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* Chat input */}
          <div className="border-t border-ink-100 p-3">
            <div className="flex items-center gap-2 bg-ink-100 rounded-[12px] px-3 py-2 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-500 transition-all">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSubmitChat()}
                placeholder="예: 한남 와인바는 빼줘"
                className="flex-1 bg-transparent outline-none text-[13.5px] placeholder:text-ink-400"
              />
              <button
                onClick={onSubmitChat}
                disabled={!chatInput.trim()}
                className="text-brand-500 hover:bg-brand-50 rounded-md p-1.5 transition-colors disabled:opacity-30"
              >
                <IconSend size={14} />
              </button>
            </div>
            <div className="text-[11px] text-ink-400 mt-2 text-center">
              {paused ? '일시정지 중 · 다시 재생을 눌러주세요' : '진행 도중 언제든 의견을 보낼 수 있어요'}
            </div>
          </div>
        </aside>

        {/* RIGHT — Scrapbook canvas */}
        <main
          ref={scrapbookRef}
          className="overflow-y-auto bg-ink-50"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        >
          <div className="max-w-[860px] mx-auto p-8 space-y-6">
            <AnimatePresence initial={false}>
              {sections.map((s) => (
                <SectionView key={s.id} section={s} trashed={trashed} onTrash={onTrash} flow={state} />
              ))}
            </AnimatePresence>

            {done && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center pt-4 pb-12">
                <Button variant="primary" size="xl" onClick={() => goto('S7-1')}>
                  C 후보 선택하기 <IconArrowRight size={16} />
                </Button>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 0.7, repeat: Infinity, delay }}
      className="block w-1.5 h-1.5 rounded-full bg-ink-400"
    />
  );
}

// ─── Scrapbook section render ────────────────────────────────────────
function SectionView({
  section,
  trashed,
  onTrash,
  flow,
}: {
  section: Section;
  trashed: Set<string>;
  onTrash: (id: string, name: string) => void;
  flow: ReturnType<typeof useFlow>['state'];
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {section.kind === 'brief' && <BriefCard flow={flow} />}
      {section.kind === 'insta' && <InstagramGrid tag={section.tag} theme={section.theme} />}
      {section.kind === 'naver' && <NaverCards title={section.title} kind={section.cands} trashed={trashed} onTrash={onTrash} />}
      {section.kind === 'map' && <MapView title={section.title} pins={section.pins} />}
      {section.kind === 'youtube' && <YouTubeRow title={section.title} theme={section.theme} videos={section.videos} />}
      {section.kind === 'filter' && <FilterPass title={section.title} kind={section.cands} dropIds={section.dropIds} trashed={trashed} />}
      {section.kind === 'shortlist' && <Shortlist title={section.title} ids={section.ids} kind={section.cands} />}
    </motion.div>
  );
}

function BriefCard({ flow }: { flow: ReturnType<typeof useFlow>['state'] }) {
  const items = [
    { label: '본근무지', val: 'SKT타워 (서울 중구 을지로 65)' },
    { label: '일정', val: `${EVENT_FULL_LABEL} · 10/10명 가능` },
    { label: '인원·예산', val: `${TEAM.size}명 · 1인 ${flow.budgetPerPerson.toLocaleString()}원` },
    { label: '성향', val: `${flow.vibePref} 분위기` },
    { label: '제약', val: '비건 1명 · 갑각류 알레르기 1명' },
    { label: '구성', val: '저녁(B) + 메인 활동(C) + 애프터(D)' },
  ];
  return (
    <Card className="p-6">
      <div className="text-[11px] font-bold text-brand-600 uppercase tracking-wider mb-1">Brief</div>
      <div className="text-[18px] font-bold text-ink-900 mb-4">탐색할 조건</div>
      <div className="grid grid-cols-2 gap-3">
        {items.map((it) => (
          <div key={it.label} className="bg-ink-50 rounded-[10px] p-3">
            <div className="text-[11px] text-ink-500 mb-0.5">{it.label}</div>
            <div className="text-[13px] font-semibold text-ink-900">{it.val}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function InstagramGrid({ tag, theme }: { tag: string; theme: Parameters<typeof img>[0] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-[6px] bg-gradient-to-br from-pink-500 via-rose-500 to-orange-400" />
        <div className="text-[12px] font-bold text-ink-700">Instagram</div>
        <div className="text-[12px] text-ink-500">{tag}</div>
      </div>
      <div className="grid grid-cols-4 gap-1 rounded-[14px] overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className="aspect-square bg-ink-100"
          >
            <Img src={img(i % 2 === 0 ? theme : (['leather', 'perfume', 'wine', 'korean'] as const)[i % 4], i, 300, 300)} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function NaverCards({
  title,
  kind,
  trashed,
  onTrash,
}: {
  title: string;
  kind: 'C' | 'B' | 'D';
  trashed: Set<string>;
  onTrash: (id: string, name: string) => void;
}) {
  const items = useMemo(
    () => (kind === 'C' ? C_CANDIDATES : kind === 'B' ? B_CANDIDATES : D_CANDIDATES),
    [kind]
  );
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-[6px] bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">N</div>
        <div className="text-[12px] font-bold text-ink-700">네이버 플레이스</div>
        <div className="text-[12px] text-ink-500">{title}</div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-3 no-scrollbar -mx-2 px-2">
        {items.map((c, i) => {
          const isTrashed = trashed.has(c.id);
          const name = 'name' in c ? c.name : '';
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: isTrashed ? 0.35 : 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="w-[220px] shrink-0 bg-white rounded-[12px] shadow-card overflow-hidden group relative"
            >
              <Img src={c.image} className={`w-full h-[120px] object-cover ${isTrashed ? 'grayscale' : ''}`} />
              {isTrashed && (
                <div className="absolute top-2 left-2"><Badge tone="danger">제외됨</Badge></div>
              )}
              <button
                onClick={() => onTrash(c.id, name)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 text-ink-600 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-elev"
                title="후보에서 제거"
              >
                <IconTrash size={13} />
              </button>
              <div className="p-3">
                <div className={`text-[13.5px] font-bold text-ink-900 truncate ${isTrashed ? 'line-through text-ink-500' : ''}`}>{c.name}</div>
                <div className="text-[11px] text-ink-500 truncate mt-0.5">
                  {'category' in c ? c.category : (c as typeof B_CANDIDATES[number]).signature}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-0.5 text-amber-500"><IconStar size={11} /></div>
                  <div className="text-[11px] text-ink-700 font-semibold tabular">{c.rating}</div>
                  <div className="text-[11px] text-ink-400">·</div>
                  <div className="text-[11px] text-ink-500">{c.area}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function MapView({ title, pins }: { title: string; pins: { id: string; name: string; walk: string; area: string }[] }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-[6px] bg-ink-900 text-white text-[10px] font-bold flex items-center justify-center">M</div>
        <div className="text-[12px] font-bold text-ink-700">지도</div>
        <div className="text-[12px] text-ink-500">{title}</div>
      </div>
      <div className="relative rounded-[12px] overflow-hidden h-[260px] bg-gradient-to-br from-emerald-50 via-blue-50 to-amber-50">
        {/* fake roads */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <line x1="0" y1="35%" x2="100%" y2="40%" stroke="#cbd5d8" strokeWidth="14" strokeLinecap="round" opacity="0.5" />
          <line x1="20%" y1="0" x2="22%" y2="100%" stroke="#cbd5d8" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
          <line x1="60%" y1="0" x2="70%" y2="100%" stroke="#cbd5d8" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
          <line x1="0" y1="75%" x2="100%" y2="80%" stroke="#cbd5d8" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
        </svg>
        {/* SKT 타워 (home) */}
        <Pin x="20%" y="55%" home label="SKT타워" delay={0} />
        {/* candidate pins */}
        <Pin x="58%" y="40%" label="성수 마음공방" walk="20분" tone="brand" delay={0.1} />
        <Pin x="62%" y="55%" label="성수 LOOM" walk="22분" tone="brand" delay={0.18} />
        <Pin x="48%" y="70%" label="한남 센티드아워" walk="25분" tone="brand" delay={0.26} />
        <Pin x="52%" y="78%" label="한남 리움" walk="24분" delay={0.34} />
        <Pin x="88%" y="32%" label="강남 BLINK" walk="35분" tone="warn" delay={0.42} />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-ink-500">
        <Legend tone="ink" label="본근무지" />
        <Legend tone="brand" label="30분 이내" />
        <Legend tone="warn" label="30분 초과" />
      </div>
    </Card>
  );
}
function Pin({ x, y, label, walk, home, tone = 'ink', delay = 0 }: { x: string; y: string; label: string; walk?: string; home?: boolean; tone?: 'brand' | 'warn' | 'ink'; delay?: number }) {
  const color = home ? 'bg-ink-900' : tone === 'brand' ? 'bg-brand-500' : tone === 'warn' ? 'bg-amber-500' : 'bg-ink-700';
  return (
    <div className="absolute" style={{ left: x, top: y, transform: 'translate(-50%, -100%)' }}>
      <motion.div initial={{ scale: 0, y: -8 }} animate={{ scale: 1, y: 0 }} transition={{ delay }}>
        <div className={`px-2 py-1 rounded-md text-white text-[10px] font-bold whitespace-nowrap ${color} shadow-elev mb-1`}>
          {home ? '🏢 ' : ''}{label}{walk && <span className="ml-1 opacity-80 tabular">· {walk}</span>}
        </div>
        <div className={`w-3 h-3 rounded-full mx-auto ${color} ring-2 ring-white`} />
      </motion.div>
    </div>
  );
}
function Legend({ tone, label }: { tone: 'brand' | 'warn' | 'ink'; label: string }) {
  const map = { brand: 'bg-brand-500', warn: 'bg-amber-500', ink: 'bg-ink-900' } as const;
  return (
    <div className="inline-flex items-center gap-1.5">
      <div className={`w-2.5 h-2.5 rounded-full ${map[tone]}`} />
      {label}
    </div>
  );
}

function YouTubeRow({ title, theme, videos }: { title: string; theme: Parameters<typeof img>[0]; videos: { title: string; channel: string; views: string; dur: string }[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-[6px] bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">▶</div>
        <div className="text-[12px] font-bold text-ink-700">YouTube</div>
        <div className="text-[12px] text-ink-500">{title}</div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {videos.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-[12px] overflow-hidden shadow-card hover:shadow-cardHover transition-shadow cursor-pointer"
          >
            <div className="relative">
              <Img src={img(theme, i + 1, 400, 240)} className="w-full h-[110px] object-cover" />
              <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded tabular">{v.dur}</div>
            </div>
            <div className="p-3">
              <div className="text-[12px] font-bold text-ink-900 line-clamp-2 leading-tight">{v.title}</div>
              <div className="text-[10.5px] text-ink-500 mt-1 inline-flex items-center gap-1">
                {v.channel} · 조회수 {v.views}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function FilterPass({
  title,
  kind,
  dropIds,
  trashed,
}: {
  title: string;
  kind: 'C' | 'B' | 'D';
  dropIds: string[];
  trashed: Set<string>;
}) {
  const items = (kind === 'C' ? C_CANDIDATES : kind === 'B' ? B_CANDIDATES : D_CANDIDATES) as Array<{ id: string; name: string; image: string; rating?: number; area?: string; reasons?: string[]; dropReason?: string }>;
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-[6px] bg-amber-100 text-amber-700 text-[11px] font-bold flex items-center justify-center">⚡</div>
        <div className="text-[12px] font-bold text-ink-700">필터링 패스</div>
        <div className="text-[12px] text-ink-500">{title}</div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((c, i) => {
          const dropped = dropIds.includes(c.id) || trashed.has(c.id);
          const reasons: string[] = (c as { reasons?: string[] }).reasons ?? [];
          return (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.025 }}
              className={`relative flex items-center gap-3 p-2.5 rounded-[10px] border ${
                dropped ? 'bg-ink-50 border-ink-200 opacity-60' : 'bg-white border-ink-100 shadow-card'
              }`}
            >
              <div className="relative shrink-0">
                <Img src={c.image} className={`w-12 h-12 rounded-[8px] object-cover ${dropped ? 'grayscale' : ''}`} />
                {dropped && (
                  <div className="absolute inset-0 rounded-[8px] bg-ink-900/30 flex items-center justify-center">
                    <IconClose size={20} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-[12.5px] font-bold ${dropped ? 'line-through text-ink-500' : 'text-ink-900'} truncate`}>
                  {c.name}
                </div>
                {dropped && reasons.length > 0 && (
                  <div className="text-[10.5px] text-rose-600 mt-0.5 line-clamp-1">· {reasons[0]}</div>
                )}
                {dropped && reasons.length === 0 && trashed.has(c.id) && (
                  <div className="text-[10.5px] text-rose-600 mt-0.5">· 사용자가 제외</div>
                )}
                {!dropped && (
                  <div className="text-[10.5px] text-ink-500 mt-0.5 inline-flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-0.5 text-amber-500"><IconStar size={9} /></span>
                    <span className="tabular text-ink-700 font-semibold">{c.rating}</span>
                    <span>· {c.area}</span>
                  </div>
                )}
              </div>
              {!dropped && (
                <div className="text-emerald-500"><IconCheck size={14} strokeWidth={3} /></div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Shortlist({ title, ids, kind }: { title: string; ids: string[]; kind: 'C' | 'B' | 'D' }) {
  const items = (kind === 'C' ? C_CANDIDATES : kind === 'B' ? B_CANDIDATES : D_CANDIDATES) as Array<{ id: string; name: string; image: string; area: string; rating?: number }>;
  const picks = ids.map((id) => items.find((x) => x.id === id)!).filter(Boolean);
  return (
    <Card className="p-5 border-2 border-brand-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-[6px] bg-brand-500 text-white text-[11px] font-bold flex items-center justify-center"><IconCheck size={12} strokeWidth={3} /></div>
        <div className="text-[12px] font-bold text-brand-700">숏리스트</div>
        <div className="text-[12px] text-ink-500">{title}</div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {picks.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-[10px] overflow-hidden ring-2 ring-brand-500"
          >
            <Img src={p.image} className="w-full h-[100px] object-cover" />
            <div className="p-3">
              <div className="text-[13px] font-bold text-ink-900 truncate">{p.name}</div>
              <div className="text-[11px] text-ink-500 mt-0.5">{p.area}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
