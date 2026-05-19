import { useFlow } from '@/flow/FlowContext';
import { C_CANDIDATES, B_CANDIDATES, D_CANDIDATES, findC } from '@/data/candidates';
import { Img, Button, Badge, Card } from '@/components/ui';
import { NavBar, Timeline, TimelineNode } from '@/components/Timeline';
import { IconArrowLeft, IconArrowRight, IconStar, IconClock, IconMapPin, IconWallet, IconCheck, IconUsers, IconSparkles } from '@/components/Icon';
import { motion, AnimatePresence } from 'framer-motion';

const C_SHORTLIST_IDS = ['c1', 'c3', 'c2'];
const B_SHORTLIST_IDS = ['b1', 'b2', 'b5'];
const D_SHORTLIST_IDS = ['d1', 'd3'];

export function S7Candidates() {
  const { screen, state, set, goto } = useFlow();
  const phase = screen === 'S7-2' ? 2 : 1;

  if (phase === 1) return <Phase1 />;
  return <Phase2 />;
}

function Phase1() {
  const { state, set, goto } = useFlow();
  const cs = C_SHORTLIST_IDS.map((id) => findC(id));

  const onPick = (id: string) => {
    set('pickedCId', id);
    setTimeout(() => goto('S7-2'), 200);
  };

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        left={
          <button onClick={() => goto('S6')} className="ml-2 inline-flex items-center gap-1 text-[13px] text-ink-500 hover:text-ink-700">
            <IconArrowLeft size={14} /> 추론 캔버스로
          </button>
        }
      />

      <div className="max-w-[1240px] mx-auto px-8 py-10">
        <Badge tone="brand">5단계 / 5단계 · 메인 활동 (C) 선택</Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">셋 중에 어디가 좋을까요?</h1>
        <p className="text-[15px] text-ink-500 mt-1">컨시어지가 추린 C 후보 3곳이에요. 마음에 드는 곳을 하나 골라주세요.</p>

        <div className="grid grid-cols-3 gap-5 mt-8">
          {cs.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer"
              onClick={() => onPick(c.id)}
            >
              <Card className="overflow-hidden h-full relative">
                {i === 0 && (
                  <div className="absolute top-3 left-3 z-10">
                    <Badge tone="brand">⭐ 컨시어지 추천</Badge>
                  </div>
                )}
                <Img src={c.image} className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge tone="neutral">{c.category}</Badge>
                    <div className="ml-auto inline-flex items-center gap-0.5 text-amber-500"><IconStar size={12} /></div>
                    <span className="text-[12px] font-bold text-ink-700 tabular">{c.rating}</span>
                    <span className="text-[11px] text-ink-400 tabular">({c.reviewCount.toLocaleString()})</span>
                  </div>
                  <div className="text-[18px] font-bold text-ink-900 leading-tight">{c.name}</div>
                  <div className="text-[12px] text-ink-500 mt-1 inline-flex items-center gap-1"><IconMapPin size={12} /> {c.transit}</div>

                  <div className="mt-4 space-y-2">
                    <div className="text-[11px] font-bold text-ink-400 uppercase tracking-wider">왜 이 활동?</div>
                    {c.whyMatch.map((w, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="text-emerald-500 mt-1"><IconCheck size={12} strokeWidth={3} /></div>
                        <div className="text-[12px] text-ink-700 leading-relaxed">{w}</div>
                      </div>
                    ))}
                  </div>

                  {c.highlightedQuotes.length > 0 && (
                    <div className="mt-4 pl-3 border-l-2 border-brand-200">
                      <div className="text-[12px] text-ink-600 italic leading-relaxed">{c.highlightedQuotes[0]}</div>
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-ink-100 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-ink-500">1인 활동비</div>
                      <div className="text-[18px] font-bold text-ink-900 tabular">{c.pricePerPerson.toLocaleString()}원</div>
                    </div>
                    <Button size="md" variant="weak">이걸로 선택 <IconArrowRight size={14} /></Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="text-[13px] text-ink-500 hover:text-ink-700 inline-flex items-center gap-1" onClick={() => goto('S6')}>
            <IconSparkles size={13} /> 다른 옵션이 보고 싶어요 → 추론 캔버스로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}

function Phase2() {
  const { state, set, goto } = useFlow();
  const c = state.pickedCId ? findC(state.pickedCId) : findC('c1');

  const bs = B_SHORTLIST_IDS.map((id) => B_CANDIDATES.find((b) => b.id === id)!);
  const ds = D_SHORTLIST_IDS.map((id) => D_CANDIDATES.find((d) => d.id === id)!);

  const pickedB = state.pickedBIds[0] ? B_CANDIDATES.find((b) => b.id === state.pickedBIds[0]) : bs[0];
  const pickedD = state.pickedDIds[0] ? D_CANDIDATES.find((d) => d.id === state.pickedDIds[0]) : ds[0];

  const nodes: TimelineNode[] = [
    { key: 'A', label: 'SKT타워', place: '18:00 퇴근', time: '18:00' },
    pickedB
      ? { key: 'B', label: '저녁', place: pickedB.name, time: '18:30 – 20:00' }
      : { key: 'B', label: '없음', empty: true },
    { key: 'C', label: '메인 활동', place: c.name, time: '20:00 – 21:30', highlight: true },
    pickedD
      ? { key: 'D', label: '애프터', place: pickedD.name, time: '21:45 – 22:30' }
      : { key: 'D', label: '없음', empty: true },
  ];

  const totalCost =
    c.pricePerPerson + (pickedB?.price ?? 0) + (pickedD?.price ?? 0);

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        left={
          <button onClick={() => goto('S7-1')} className="ml-2 inline-flex items-center gap-1 text-[13px] text-ink-500 hover:text-ink-700">
            <IconArrowLeft size={14} /> C 다시 선택
          </button>
        }
      />

      <div className="max-w-[1240px] mx-auto px-8 py-10 pb-32">
        {/* Top: live timeline */}
        <div className="sticky top-[60px] -mx-8 px-8 py-4 bg-ink-50/95 backdrop-blur z-30 border-b border-ink-200">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">미니 타임라인</div>
              <div className="text-[14px] text-ink-700 mt-0.5">선택할 때마다 실시간으로 채워져요</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-ink-500">1인 합계</div>
              <div className="text-[20px] font-bold text-ink-900 tabular">{totalCost.toLocaleString()}원</div>
            </div>
          </div>
          <Timeline nodes={nodes} />
        </div>

        {/* C fixed at top */}
        <div className="mt-8">
          <div className="text-[11px] font-bold text-brand-600 uppercase tracking-wider mb-2">선택한 메인 활동 (C)</div>
          <Card className="overflow-hidden flex">
            <Img src={c.image} className="w-[280px] h-[160px] object-cover" />
            <div className="flex-1 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[18px] font-bold text-ink-900">{c.name}</div>
                  <div className="text-[12px] text-ink-500 mt-0.5">{c.category}</div>
                  <div className="text-[12px] text-ink-500 mt-1 inline-flex items-center gap-1"><IconMapPin size={12} /> {c.transit}</div>
                </div>
                <button onClick={() => goto('S7-1')} className="text-[12px] text-brand-600 hover:underline">변경</button>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <Badge tone="brand">{c.signature}</Badge>
                <div className="text-[14px] font-bold text-ink-900 tabular ml-auto">{c.pricePerPerson.toLocaleString()}원</div>
              </div>
            </div>
          </Card>
        </div>

        {/* B candidates */}
        <Section
          letter="B"
          title="저녁 식사 후보"
          subtitle="C 활동 전 18:30 – 20:00 · 성수 도보 5분 이내"
          candidates={bs}
          pickedId={pickedB?.id}
          onPick={(id) => set('pickedBIds', [id])}
        />

        {/* D candidates */}
        <Section
          letter="D"
          title="애프터 후보"
          subtitle="C 활동 후 21:45 – 22:30 · 한남"
          candidates={ds}
          pickedId={pickedD?.id}
          onPick={(id) => set('pickedDIds', [id])}
        />

        {/* Bottom sticky CTA */}
        <div className="fixed left-0 right-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-ink-200">
          <div className="max-w-[1240px] mx-auto px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-[11px] text-ink-500">1인 합계</div>
                <div className="text-[20px] font-bold text-ink-900 tabular">{totalCost.toLocaleString()}원</div>
              </div>
              <div>
                <div className="text-[11px] text-ink-500">전체</div>
                <div className="text-[16px] font-bold text-ink-700 tabular">{(totalCost * state.partySize).toLocaleString()}원 / {state.partySize}명</div>
              </div>
              <div className="text-[12px] text-ink-500 inline-flex items-center gap-1">
                <IconCheck size={12} className="text-emerald-500" strokeWidth={3} /> 비건·갑각류 케어 메뉴 확인됨
              </div>
            </div>
            <Button variant="primary" size="xl" onClick={() => goto('S8')}>
              이 계획으로 예약 진행 <IconArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  letter,
  title,
  subtitle,
  candidates,
  pickedId,
  onPick,
}: {
  letter: 'B' | 'D';
  title: string;
  subtitle: string;
  candidates: { id: string; name: string; signature: string; price: number; rating: number; reviewCount: number; image: string; walkMin: number; veganOk: boolean; shellfishFree: boolean }[];
  pickedId?: string;
  onPick: (id: string) => void;
}) {
  return (
    <div className="mt-8">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <div className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">{letter} 슬롯</div>
          <div className="text-[20px] font-bold text-ink-900 mt-1">{title}</div>
          <div className="text-[13px] text-ink-500 mt-0.5">{subtitle}</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {candidates.map((c, i) => {
          const picked = c.id === pickedId;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onPick(c.id)}
              className="cursor-pointer"
            >
              <Card className={`overflow-hidden relative transition-all ${picked ? 'ring-2 ring-brand-500 shadow-cardHover' : 'hover:shadow-cardHover'}`}>
                <AnimatePresence>
                  {picked && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-elev"
                    >
                      <IconCheck size={14} strokeWidth={3} />
                    </motion.div>
                  )}
                </AnimatePresence>
                <Img src={c.image} className="w-full h-[150px] object-cover" />
                <div className="p-4">
                  <div className="text-[15px] font-bold text-ink-900">{c.name}</div>
                  <div className="text-[12px] text-ink-500 mt-0.5">{c.signature}</div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <div className="inline-flex items-center gap-0.5 text-amber-500"><IconStar size={11} /></div>
                    <span className="text-[12px] font-bold text-ink-700 tabular">{c.rating}</span>
                    <span className="text-[11px] text-ink-400 tabular">({c.reviewCount.toLocaleString()})</span>
                    {c.walkMin > 0 && (
                      <span className="text-[11px] text-ink-500">· 도보 {c.walkMin}분</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-3 flex-wrap">
                    {c.veganOk && <Badge tone="success">비건 가능</Badge>}
                    {c.shellfishFree && <Badge tone="success">갑각류 X</Badge>}
                    <div className="ml-auto text-[14px] font-bold text-ink-900 tabular">{c.price.toLocaleString()}원</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
