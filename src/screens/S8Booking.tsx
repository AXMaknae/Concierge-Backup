import { useEffect, useState } from 'react';
import { useFlow } from '@/flow/FlowContext';
import { findC, B_CANDIDATES, D_CANDIDATES } from '@/data/candidates';
import { Card, Button, Badge, Divider } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconCheck, IconClock, IconArrowRight } from '@/components/Icon';

type Step = {
  id: string;
  label: string;
  detail: string;
  amount: number;
};

export function S8Booking() {
  const { state, goto } = useFlow();
  const c = state.pickedCId ? findC(state.pickedCId) : findC('c1');
  const b = state.pickedBIds[0] ? B_CANDIDATES.find((x) => x.id === state.pickedBIds[0])! : B_CANDIDATES[0];
  const d = state.pickedDIds[0] ? D_CANDIDATES.find((x) => x.id === state.pickedDIds[0])! : D_CANDIDATES[0];

  const steps: Step[] = [
    { id: 'b', label: `B · ${b.name}`, detail: `${b.signature} · 단체석 ${state.partySize}명`, amount: b.price * state.partySize },
    { id: 'c', label: `C · ${c.name}`, detail: `${c.signature} · ${state.partySize}인 클래스`, amount: c.pricePerPerson * state.partySize },
    { id: 'd', label: `D · ${d.name}`, detail: `${d.signature} · ${state.partySize}인 좌석`, amount: d.price * state.partySize },
  ];

  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    if (doneCount >= steps.length) {
      const t = setTimeout(() => goto('S9'), 1400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDoneCount((n) => n + 1), 1200);
    return () => clearTimeout(t);
  }, [doneCount, goto, steps.length]);

  const totalPerPerson = c.pricePerPerson + b.price + d.price;
  const total = totalPerPerson * state.partySize;

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar />
      <div className="max-w-[920px] mx-auto px-8 py-16">
        <Badge tone="brand">예약 진행 중</Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">Concierge Agent가 예약을 잡고 있어요.</h1>
        <p className="text-[15px] text-ink-500 mt-1">잠시만 기다려주세요. 결제는 회사 카드로 자동 처리돼요.</p>

        <Card className="mt-8 p-7">
          <div className="space-y-4">
            {steps.map((s, i) => {
              const status = i < doneCount ? 'done' : i === doneCount ? 'in_progress' : 'pending';
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-4 p-4 rounded-[12px] bg-ink-50 animate-floatIn"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                    {status === 'done' && (
                      <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <IconCheck size={18} strokeWidth={3} />
                      </div>
                    )}
                    {status === 'in_progress' && (
                      <div className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center">
                        <div className="animate-spin">
                          <IconClock size={18} />
                        </div>
                      </div>
                    )}
                    {status === 'pending' && (
                      <div className="w-10 h-10 rounded-full bg-ink-200 text-ink-400 flex items-center justify-center">
                        <IconClock size={16} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-[14px] font-bold text-ink-900">{s.label}</div>
                    <div className="text-[12px] text-ink-500 mt-0.5">{s.detail}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-bold text-ink-900 tabular">{s.amount.toLocaleString()}원</div>
                    <div className="text-[11px] text-ink-500 mt-0.5">
                      {status === 'done' && '예약 완료'}
                      {status === 'in_progress' && '예약 중...'}
                      {status === 'pending' && '대기'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Divider className="my-5" />

          <div className="flex justify-between items-center text-[14px]">
            <div className="text-ink-600">1인 합계</div>
            <div className="font-bold text-ink-900 tabular">{totalPerPerson.toLocaleString()}원</div>
          </div>
          <div className="flex justify-between items-center mt-1">
            <div className="text-[18px] font-bold text-ink-900">전체 합계</div>
            <div className="text-[24px] font-bold text-ink-900 tabular">{total.toLocaleString()}원</div>
          </div>

          {doneCount >= steps.length && (
            <div className="mt-6 animate-floatIn">
              <Button variant="primary" size="xl" className="w-full" onClick={() => goto('S9')}>
                팀에 공지 보내기 <IconArrowRight size={16} />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
