import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useFlow } from '@/flow/FlowContext';
import { REFERENCES } from '@/data/references';
import { TEAM } from '@/data/team';
import { Img, Pill, Badge, Button } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconSearch, IconSparkles, IconArrowRight, IconPlus, IconCalendar, IconWallet, IconUsers } from '@/components/Icon';

const CATEGORIES = [
  { id: 'dinner', label: '회식', emoji: '🍷', desc: '저녁 자리부터 애프터까지', active: true },
  { id: 'camp', label: '캠핑', emoji: '🪵', desc: '워크숍·소풍·1박 일정' },
  { id: 'snack', label: '간식', emoji: '🍩', desc: '오피스 간식 정기 배송' },
  { id: 'welcome', label: '환영', emoji: '🌱', desc: '신규 입사자 온보딩' },
  { id: 'cere', label: '경조사', emoji: '🤍', desc: '꽃·조의·축하 케어' },
];

const FILTERS = ['이번 주 인기', '우리 본부와 유사한 팀', '2주 안에 가능', '예산 5만원 이하', '10명 이내', '조용한'];

const SUGGEST_QUERIES = [
  '다음 주 우리 팀 회식 잡아줘',
  '5월 마지막 주 금요일 캠핑',
  '비건 1명 있는 디자인팀 회식',
  '본근무지 가까운 조용한 곳',
];

export function S0Discovery() {
  const { goto, set } = useFlow();
  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>(['우리 본부와 유사한 팀', '조용한']);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const sorted = useMemo(() => {
    return [...REFERENCES].sort((a, b) => {
      const score = (r: typeof a) =>
        r.similarity * 10 +
        (activeFilters.includes('우리 본부와 유사한 팀') && r.similarity >= 2 ? 5 : 0) +
        (activeFilters.includes('조용한') && r.vibe === '조용한' ? 4 : 0) +
        (activeFilters.includes('예산 5만원 이하') && r.budgetPerPerson <= 50000 ? 4 : 0);
      return score(b) - score(a);
    });
  }, [activeFilters]);

  const toggleFilter = (f: string) =>
    setActiveFilters((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]));

  const onPick = (id: string) => {
    set('selectedReferenceId', id);
    goto('S1');
  };

  const onSubmit = () => {
    set('selectedReferenceId', sorted[0].id);
    goto('S1');
  };

  return (
    <div className="bg-white min-h-screen">
      <NavBar
        right={
          <>
            <div className="text-[13px] text-ink-500">{TEAM.name}</div>
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 text-[12px] font-bold flex items-center justify-center">민</div>
          </>
        }
      />

      {/* Hero search */}
      <div className="max-w-[1240px] mx-auto px-8 pt-10 pb-6">
        <div className="text-center mb-6">
          <div className="text-[12px] font-semibold text-brand-600 mb-2 tracking-wider">PRESET · 회식</div>
          <h1 className="text-[34px] font-bold text-ink-900 tracking-tight">
            어떤 자리를 만들어볼까요?
          </h1>
          <p className="text-[15px] text-ink-500 mt-2">
            일정·예산·인원을 자유롭게 말해주세요. 비슷한 팀이 다녀온 곳부터 보여드릴게요.
          </p>
        </div>

        <motion.div
          layout
          className="max-w-[820px] mx-auto bg-white border border-ink-200 rounded-[18px] shadow-card focus-within:border-brand-500 focus-within:shadow-elev transition-all"
        >
          <div className="flex items-center gap-3 px-5 py-4">
            <IconSearch className="text-ink-400" size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
              placeholder="다음 주 우리 팀 회식 잡아줘"
              className="flex-1 outline-none text-[16px] placeholder:text-ink-400"
            />
            <Button size="md" onClick={onSubmit}>
              <IconSparkles size={16} />
              Concierge Agent에게 맡기기
            </Button>
          </div>
          <div className="px-5 pb-4 flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-ink-400 mr-1">예시 ·</span>
            {SUGGEST_QUERIES.map((q) => (
              <button
                key={q}
                onClick={() => setQuery(q)}
                className="text-[12px] text-ink-600 px-2 py-1 rounded-full hover:bg-ink-100 transition-colors"
              >
                "{q}"
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Main: side categories + grid */}
      <div className="max-w-[1240px] mx-auto px-8 grid grid-cols-[200px_1fr] gap-10 pb-20">
        {/* Sidebar */}
        <aside className="sticky top-[80px] self-start">
          <div className="text-[11px] font-bold text-ink-400 uppercase tracking-wider mb-3">서비스 카테고리</div>
          <div className="space-y-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors ${
                  c.active ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-ink-100'
                }`}
              >
                <div className="text-[18px]">{c.emoji}</div>
                <div>
                  <div className="text-[14px] font-semibold">{c.label}</div>
                  <div className="text-[11px] text-ink-500 leading-tight mt-0.5">{c.desc}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-ink-50 rounded-[14px]">
            <div className="text-[12px] font-semibold text-ink-700 mb-1">새로 만들기</div>
            <div className="text-[11px] text-ink-500 mb-3">레퍼런스 없이 처음부터 일정을 짤 수 있어요.</div>
            <Button size="sm" variant="weak" onClick={() => goto('S2')}>
              <IconPlus size={14} /> 처음부터 만들기
            </Button>
          </div>
        </aside>

        {/* Grid */}
        <main>
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {FILTERS.map((f) => (
              <Pill
                key={f}
                active={activeFilters.includes(f)}
                tone={activeFilters.includes(f) ? 'brand' : 'neutral'}
                onClick={() => toggleFilter(f)}
              >
                {f}
              </Pill>
            ))}
          </div>

          {/* Masonry-ish columns */}
          <div className="columns-3 gap-4 [column-fill:_balance]">
            {sorted.map((r, i) => (
              <motion.article
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                onMouseEnter={() => setHoverId(r.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => onPick(r.id)}
                className="mb-4 break-inside-avoid relative rounded-[16px] overflow-hidden cursor-pointer group bg-ink-100 shadow-card hover:shadow-cardHover transition-shadow"
              >
                <div className="relative">
                  <Img
                    src={r.cover}
                    alt={r.teamName}
                    className={`w-full object-cover ${i % 3 === 0 ? 'h-[360px]' : i % 3 === 1 ? 'h-[280px]' : 'h-[320px]'}`}
                  />
                  {r.similarity >= 3 && (
                    <div className="absolute top-3 left-3">
                      <Badge tone="brand">본부 유사도 매우 높음</Badge>
                    </div>
                  )}
                  {hoverId === r.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-4 text-white"
                    >
                      <div className="font-bold text-[15px]">{r.teamName}</div>
                      <div className="text-[12px] text-white/80 mb-2">{r.division} · {r.size}명</div>
                      <div className="flex flex-wrap gap-3 text-[11px] text-white/90">
                        <span className="inline-flex items-center gap-1"><IconCalendar size={12} /> {r.date}</span>
                        <span className="inline-flex items-center gap-1"><IconWallet size={12} /> 1인 {r.budgetPerPerson.toLocaleString()}원</span>
                        <span className="inline-flex items-center gap-1"><IconUsers size={12} /> {r.size}명</span>
                      </div>
                    </motion.div>
                  )}
                </div>
                {hoverId !== r.id && (
                  <div className="p-3">
                    <div className="text-[13px] font-bold text-ink-900 truncate">{r.teamName}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5 truncate">{r.division} · {r.vibe} · 1인 {r.budgetPerPerson.toLocaleString()}원</div>
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="ghost" size="md" onClick={() => goto('S2')}>
              마음에 드는 게 없나요? 처음부터 만들기
              <IconArrowRight size={16} />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
