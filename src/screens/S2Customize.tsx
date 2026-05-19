import { useFlow } from '@/flow/FlowContext';
import { REFERENCES } from '@/data/references';
import { TEAM } from '@/data/team';
import { POLL_WINDOW_LABEL } from '@/data/poll';
import { Img, Button, Badge, Card } from '@/components/ui';
import { NavBar, Timeline, TimelineNode } from '@/components/Timeline';
import { IconArrowLeft, IconArrowRight, IconCalendar, IconWallet, IconUsers, IconSlack } from '@/components/Icon';

const WINDOWS = ['다음 주', '2주 내', '한 달 내', '직접 지정'] as const;
const MEAL_OPTIONS = [
  { id: 'dinner-only', label: '저녁만', desc: 'B만 포함' },
  { id: 'after-only', label: '애프터만', desc: 'D만 포함' },
  { id: 'both', label: '저녁 + 애프터', desc: 'B · D 모두' },
  { id: 'none', label: '없음', desc: '활동만' },
] as const;
const VIBE_OPTIONS: Array<'조용한' | '활동적' | '식사·문화'> = ['조용한', '활동적', '식사·문화'];

export function S2Customize() {
  const { state, set, goto } = useFlow();
  const ref = REFERENCES.find((r) => r.id === state.selectedReferenceId) ?? REFERENCES[0];

  const nodes: TimelineNode[] = [
    { key: 'A', label: 'SKT타워', place: ref.slots.a.place },
    state.mealsIncluded === 'dinner-only' || state.mealsIncluded === 'both'
      ? { key: 'B', label: '저녁 (식사)', place: 'Concierge Agent가 추천' }
      : { key: 'B', label: '없음', empty: true },
    { key: 'C', label: ref.slots.c.label, place: ref.slots.c.place, highlight: true },
    state.mealsIncluded === 'after-only' || state.mealsIncluded === 'both'
      ? { key: 'D', label: '애프터', place: 'Concierge Agent가 추천' }
      : { key: 'D', label: '없음', empty: true },
  ];

  const totalBudget = state.budgetPerPerson * state.partySize;

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        left={
          <button onClick={() => goto('S1')} className="ml-2 inline-flex items-center gap-1 text-[13px] text-ink-500 hover:text-ink-700">
            <IconArrowLeft size={14} /> 레퍼런스로
          </button>
        }
      />

      <div className="max-w-[1240px] mx-auto px-8 py-10">
        <div className="mb-8">
          <Badge tone="brand">2단계 / 5단계</Badge>
          <h1 className="text-[28px] font-bold text-ink-900 mt-2">우리 팀에 맞게 다듬어볼게요.</h1>
          <p className="text-[15px] text-ink-500 mt-1">팀에 Poll을 보내기 전에 기본 조건을 확인해주세요.</p>
        </div>

        <div className="grid grid-cols-[420px_1fr] gap-6">
          {/* Left: timeline preview */}
          <div className="space-y-4">
            <Card className="p-6">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">기준 일정</div>
              <Timeline nodes={nodes} />
            </Card>

            <Card className="overflow-hidden">
              <Img src={ref.slots.c.image} className="w-full h-[180px] object-cover" />
              <div className="p-5">
                <Badge tone="brand">기준 활동</Badge>
                <div className="text-[16px] font-bold text-ink-900 mt-2">{ref.slots.c.place}</div>
                <div className="text-[13px] text-ink-500 mt-1">{ref.slots.c.menu} · 1인 {ref.slots.c.price.toLocaleString()}원</div>
                <p className="text-[12px] text-ink-500 mt-3 leading-relaxed">
                  ※ 이건 참고용이에요. 실제로는 팀 Poll 응답과 조건을 보고 Concierge Agent가 다시 추천해요.
                </p>
              </div>
            </Card>
          </div>

          {/* Right: form */}
          <div className="space-y-4">
            <Card className="p-6">
              <FieldLabel icon={<IconCalendar size={14} />}>일정 윈도우</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {WINDOWS.map((w) => (
                  <button
                    key={w}
                    onClick={() => set('dateWindow', w)}
                    className={`px-4 py-2 rounded-[10px] text-[14px] font-semibold transition-colors ${
                      state.dateWindow === w
                        ? 'bg-brand-500 text-white'
                        : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              {state.dateWindow === '다음 주' && (
                <div className="text-[12px] text-ink-500 mt-3 inline-flex items-center gap-1">
                  <IconCalendar size={12} /> {POLL_WINDOW_LABEL} 범위 안에서 후보 슬롯 4개를 만들어요.
                </div>
              )}
            </Card>

            <Card className="p-6">
              <FieldLabel>식사 포함</FieldLabel>
              <div className="grid grid-cols-4 gap-2">
                {MEAL_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => set('mealsIncluded', m.id)}
                    className={`text-left p-3 rounded-[12px] border-2 transition-all ${
                      state.mealsIncluded === m.id
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-ink-200 bg-white hover:border-ink-300'
                    }`}
                  >
                    <div className="text-[14px] font-bold text-ink-900">{m.label}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5">{m.desc}</div>
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <FieldLabel>팀 성향</FieldLabel>
              <div className="flex gap-2">
                {VIBE_OPTIONS.map((v) => (
                  <button
                    key={v}
                    onClick={() => set('vibePref', v)}
                    className={`flex-1 py-3 rounded-[10px] text-[14px] font-semibold transition-colors ${
                      state.vibePref === v ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <FieldLabel icon={<IconWallet size={14} />}>1인 예산</FieldLabel>
              <div className="flex items-baseline gap-2 mb-2">
                <div className="text-[28px] font-bold text-ink-900 tabular">{state.budgetPerPerson.toLocaleString()}원</div>
                <div className="text-[13px] text-ink-500">/ 1인</div>
              </div>
              <input
                type="range"
                min={30000}
                max={150000}
                step={5000}
                value={state.budgetPerPerson}
                onChange={(e) => set('budgetPerPerson', Number(e.target.value))}
                className="w-full accent-brand-500"
              />
              <div className="flex justify-between text-[11px] text-ink-500 mt-1 tabular">
                <span>3만원</span>
                <span>15만원</span>
              </div>
              <div className="mt-3 text-[12px] text-ink-500">
                전체 합계: <span className="font-bold text-ink-900 tabular">{totalBudget.toLocaleString()}원</span> ({state.partySize}명)
              </div>
            </Card>

            <Card className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <FieldLabel icon={<IconUsers size={14} />}>팀 인원수</FieldLabel>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => set('partySize', Math.max(2, state.partySize - 1))}
                      className="w-9 h-9 rounded-full bg-ink-100 text-ink-700 hover:bg-ink-200 flex items-center justify-center font-bold"
                    >
                      −
                    </button>
                    <div className="text-[24px] font-bold text-ink-900 tabular w-12 text-center">{state.partySize}</div>
                    <button
                      onClick={() => set('partySize', state.partySize + 1)}
                      className="w-9 h-9 rounded-full bg-ink-100 text-ink-700 hover:bg-ink-200 flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                    <div className="text-[12px] text-ink-500 ml-2">{TEAM.shortName}</div>
                  </div>
                </div>
                <div>
                  <FieldLabel icon={<IconSlack size={14} />}>Slack 채널</FieldLabel>
                  <div className="flex items-center gap-2 h-10 px-3 rounded-[10px] bg-ink-100">
                    <IconSlack size={14} className="text-ink-500" />
                    <div className="text-[14px] font-semibold text-ink-800">{state.slackChannel}</div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="xl" onClick={() => goto('S1')}>이전</Button>
              <Button variant="primary" size="xl" onClick={() => goto('S3')}>
                팀에게 Poll 보내기 <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3 inline-flex items-center gap-1.5">
      {icon}
      {children}
    </div>
  );
}
