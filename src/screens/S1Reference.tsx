import { useFlow } from '@/flow/FlowContext';
import { REFERENCES } from '@/data/references';
import { Img, Button, Badge, Card, Divider } from '@/components/ui';
import { Timeline, NavBar, TimelineNode } from '@/components/Timeline';
import { IconArrowLeft, IconArrowRight, IconClock, IconMapPin, IconWallet, IconUsers, IconStar } from '@/components/Icon';
import { motion } from 'framer-motion';

export function S1Reference() {
  const { state, goto } = useFlow();
  const ref = REFERENCES.find((r) => r.id === state.selectedReferenceId) ?? REFERENCES[0];

  const nodes: TimelineNode[] = [
    { key: 'A', label: 'SKT타워', place: ref.slots.a.place, time: ref.slots.a.time },
    ref.slots.b
      ? { key: 'B', label: ref.slots.b.label, place: ref.slots.b.place, time: ref.slots.b.time }
      : { key: 'B', label: '없음', empty: true },
    { key: 'C', label: ref.slots.c.label, place: ref.slots.c.place, time: ref.slots.c.time, highlight: true },
    ref.slots.d
      ? { key: 'D', label: ref.slots.d.label, place: ref.slots.d.place, time: ref.slots.d.time }
      : { key: 'D', label: '없음', empty: true },
  ];

  const totalCost = (ref.slots.b?.price ?? 0) + ref.slots.c.price + (ref.slots.d?.price ?? 0);

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        left={
          <button onClick={() => goto('S0')} className="ml-2 inline-flex items-center gap-1 text-[13px] text-ink-500 hover:text-ink-700">
            <IconArrowLeft size={14} /> 둘러보기로
          </button>
        }
      />

      <div className="max-w-[1240px] mx-auto px-8 py-10">
        {/* Hero header */}
        <div className="flex gap-8 mb-8">
          <div className="w-[420px] shrink-0 rounded-[20px] overflow-hidden shadow-card">
            <Img src={ref.cover} alt={ref.teamName} className="w-full h-[280px] object-cover" />
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <Badge tone="brand">레퍼런스</Badge>
              <Badge tone="neutral">{ref.vibe} 분위기</Badge>
              {ref.similarity >= 3 && <Badge tone="success">본부 유사도 높음</Badge>}
            </div>
            <h1 className="text-[28px] font-bold text-ink-900 leading-tight mb-2">{ref.teamName}의 회식</h1>
            <div className="text-[14px] text-ink-500 mb-5">{ref.division} · {ref.date}</div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <Stat icon={<IconUsers size={16} />} label="인원" value={`${ref.size}명`} />
              <Stat icon={<IconWallet size={16} />} label="1인 비용" value={`${ref.budgetPerPerson.toLocaleString()}원`} />
              <Stat icon={<IconClock size={16} />} label="총 소요" value="4시간 30분" />
            </div>

            <div className="mt-auto flex gap-2">
              <Button variant="primary" size="xl" onClick={() => goto('S2')}>
                이 일정으로 우리 팀 회식 만들기 <IconArrowRight size={16} />
              </Button>
              <Button variant="ghost" size="xl" onClick={() => goto('S0')}>다른 레퍼런스</Button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <Card className="p-8 mb-8">
          <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-4">전체 일정</div>
          <Timeline nodes={nodes} size="lg" />
        </Card>

        {/* Slot details */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {ref.slots.b && <SlotCard letter="B" data={ref.slots.b} />}
          <SlotCard letter="C" data={ref.slots.c} highlight />
          {ref.slots.d && <SlotCard letter="D" data={ref.slots.d} />}
        </div>

        {/* Cost + review */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">비용 명세</div>
            <div className="space-y-2 text-[14px]">
              {ref.slots.b && <Row label={`B · ${ref.slots.b.menu}`} value={`${ref.slots.b.price.toLocaleString()}원`} />}
              <Row label={`C · ${ref.slots.c.menu}`} value={`${ref.slots.c.price.toLocaleString()}원`} />
              {ref.slots.d && <Row label={`D · ${ref.slots.d.menu}`} value={`${ref.slots.d.price.toLocaleString()}원`} />}
            </div>
            <Divider className="my-3" />
            <Row label="1인 합계" value={`${totalCost.toLocaleString()}원`} bold />
            <Row label="전체 합계" value={`${(totalCost * ref.size).toLocaleString()}원`} />
          </Card>

          <Card className="p-6">
            <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">해당 팀 후기</div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 text-[12px] font-bold flex items-center justify-center">
                {ref.review.author[0]}
              </div>
              <div className="text-[13px] text-ink-700 font-semibold">{ref.review.author}</div>
              <div className="ml-auto flex items-center gap-0.5 text-amber-500">
                <IconStar size={12} /><IconStar size={12} /><IconStar size={12} /><IconStar size={12} /><IconStar size={12} />
              </div>
            </div>
            <blockquote className="text-[14px] text-ink-700 leading-relaxed">"{ref.review.text}"</blockquote>
          </Card>
        </div>

        {/* Photo gallery */}
        <div>
          <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">사진</div>
          <div className="grid grid-cols-3 gap-3">
            {ref.cardImages.slice(0, 3).map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="aspect-[4/3] rounded-[14px] overflow-hidden bg-ink-100">
                <Img src={src} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sticky CTA at bottom for safety */}
        <div className="mt-10 text-center">
          <Button variant="primary" size="xl" onClick={() => goto('S2')}>
            이 일정으로 우리 팀 회식 만들기 <IconArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-ink-50 rounded-[12px] p-3">
      <div className="flex items-center gap-1.5 text-ink-500 text-[12px]"><span className="text-ink-400">{icon}</span> {label}</div>
      <div className="font-bold text-ink-900 text-[16px] mt-1 tabular">{value}</div>
    </div>
  );
}

function SlotCard({ letter, data, highlight }: { letter: 'B' | 'C' | 'D'; data: { label: string; place: string; time: string; image: string; menu: string; price: number }; highlight?: boolean }) {
  return (
    <Card className={`overflow-hidden ${highlight ? 'ring-2 ring-brand-500' : ''}`}>
      <Img src={data.image} className="w-full h-[160px] object-cover" />
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold ${highlight ? 'bg-brand-500 text-white' : 'bg-ink-900 text-white'}`}>{letter}</div>
          <div className="text-[13px] text-ink-500">{data.label}</div>
        </div>
        <div className="text-[15px] font-bold text-ink-900 mb-1">{data.place}</div>
        <div className="text-[12px] text-ink-500 mb-2 inline-flex items-center gap-1"><IconClock size={12} /> {data.time}</div>
        <div className="text-[13px] text-ink-700">{data.menu}</div>
        <div className="text-[14px] text-brand-700 font-bold mt-2 tabular">1인 {data.price.toLocaleString()}원</div>
      </div>
    </Card>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <div className={`text-ink-600 ${bold ? 'font-semibold text-ink-900' : ''}`}>{label}</div>
      <div className={`tabular ${bold ? 'text-ink-900 font-bold text-[16px]' : 'text-ink-700'}`}>{value}</div>
    </div>
  );
}
