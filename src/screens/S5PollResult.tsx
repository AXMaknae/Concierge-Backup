import { Fragment } from 'react';
import { useFlow } from '@/flow/FlowContext';
import { TEAM } from '@/data/team';
import { POLL_SLOTS, POLL_RESPONSES, BEST_SLOT_ID, EVENT_FULL_LABEL } from '@/data/poll';
import { Button, Card, Badge } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconArrowRight, IconCheck, IconClose, IconSparkles } from '@/components/Icon';
import { motion } from 'framer-motion';

export function S5PollResult() {
  const { goto } = useFlow();

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar />
      <div className="max-w-[1240px] mx-auto px-8 py-10">
        <Badge tone="success">
          <IconCheck size={11} strokeWidth={3} /> 10/10 응답 완료
        </Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">Poll 결과를 정리했어요.</h1>
        <p className="text-[15px] text-ink-500 mt-1">가능 인원과 식사 제약을 한눈에 보세요.</p>

        <div className="grid grid-cols-[1fr_360px] gap-6 mt-8">
          {/* Schedule matrix */}
          <Card className="p-7 overflow-x-auto">
            <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-4">일정 매트릭스</div>
            <div className="min-w-[700px]">
              <div className="grid" style={{ gridTemplateColumns: `200px repeat(${POLL_SLOTS.length}, 1fr)` }}>
                <div className="p-2 text-[11px] text-ink-400 font-semibold">팀원 \ 슬롯</div>
                {POLL_SLOTS.map((s) => (
                  <div key={s.id} className={`p-3 rounded-t-[10px] text-center ${s.id === BEST_SLOT_ID ? 'bg-brand-50' : ''}`}>
                    <div className="text-[12px] font-bold text-ink-900">{s.date}</div>
                    <div className="text-[11px] text-ink-500 tabular mt-0.5">{s.time}</div>
                  </div>
                ))}

                {TEAM.members.map((m, idx) => {
                  const resp = POLL_RESPONSES.find((r) => r.memberIndex === idx)!;
                  return (
                    <Fragment key={`row-${idx}`}>
                      <div className="p-3 flex items-center gap-2 border-t border-ink-100">
                        <span>{m.emoji}</span>
                        <span className="text-[13px] font-semibold text-ink-800">{m.name}</span>
                      </div>
                      {POLL_SLOTS.map((s) => {
                        const ok = resp.availability[s.id];
                        return (
                          <motion.div
                            key={`${idx}-${s.id}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.03 + 0.1 }}
                            className={`p-3 border-t border-ink-100 flex items-center justify-center ${s.id === BEST_SLOT_ID ? 'bg-brand-50/40' : ''}`}
                          >
                            {ok ? (
                              <div className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center">
                                <IconCheck size={12} strokeWidth={3} />
                              </div>
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-ink-100 text-ink-400 flex items-center justify-center">
                                <IconClose size={12} />
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </Fragment>
                  );
                })}

                <div className="p-3 text-[12px] text-ink-500 font-semibold border-t-2 border-ink-200">전체 가능</div>
                {POLL_SLOTS.map((s) => {
                  const yes = POLL_RESPONSES.filter((r) => r.availability[s.id]).length;
                  const best = s.id === BEST_SLOT_ID;
                  return (
                    <div key={`tally-${s.id}`} className={`p-3 text-center border-t-2 border-ink-200 ${best ? 'bg-brand-50' : ''}`}>
                      <div className={`text-[20px] font-bold tabular ${best ? 'text-brand-700' : 'text-ink-700'}`}>{yes}/{TEAM.size}</div>
                      {best && <Badge tone="brand">최적</Badge>}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Constraints */}
          <div className="space-y-4">
            <Card className="p-5 border-2 border-amber-100">
              <div className="text-[12px] font-bold text-amber-700 uppercase tracking-wider mb-3">⚠ 식사 제약</div>
              {TEAM.members.filter((m) => m.vegan || m.shellfish).map((m) => {
                const notes = [m.vegan && '비건', m.shellfish && '갑각류 알레르기'].filter(Boolean).join(' · ');
                return (
                  <div key={m.name} className="flex items-start gap-2 mb-2 last:mb-0">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-[14px]">{m.emoji}</div>
                    <div>
                      <div className="text-[13px] font-bold text-ink-900">{m.name}</div>
                      <div className="text-[12px] text-ink-600 mt-0.5">{notes}</div>
                    </div>
                  </div>
                );
              })}
            </Card>

            <Card className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-brand-50 flex items-center justify-center"><IconSparkles size={14} className="text-brand-600" /></div>
                <div className="text-[13px] font-bold text-ink-900">Concierge Agent 분석</div>
              </div>
              <ul className="text-[13px] text-ink-700 leading-relaxed space-y-1.5">
                <li>· {EVENT_FULL_LABEL} 슬롯이 <span className="font-bold text-brand-700">10/10 가능</span></li>
                <li>· 5/30(토)도 7/10 가능 — 백업 슬롯</li>
                <li>· 비건 1명, 갑각류 1명 — 메뉴 필터링 반영</li>
                <li>· 본근무지 SKT타워에서 30분 이내 동선 권장</li>
              </ul>
            </Card>

            <Button variant="primary" size="xl" className="w-full" onClick={() => goto('S6')}>
              계획 수립 시작 <IconArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
