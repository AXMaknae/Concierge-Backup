import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFlow } from '@/flow/FlowContext';
import { TEAM } from '@/data/team';
import { POLL_SLOTS, POLL_RESPONSES } from '@/data/poll';
import { Button, Card, Badge } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconArrowRight, IconCheck, IconClock, IconSend } from '@/components/Icon';

export function S4PollWait() {
  const { goto } = useFlow();
  const [elapsed, setElapsed] = useState(0); // ms scaled
  const [respondedCount, setRespondedCount] = useState(0);
  const [paused] = useState(false);

  // Scale: 1 real sec = 1000ms — we treat respondedAt as ms but accelerated.
  useEffect(() => {
    if (paused) return;
    const start = Date.now();
    const tick = () => {
      const delta = (Date.now() - start) * 1.6; // accelerate
      setElapsed(delta);
      const count = POLL_RESPONSES.filter((r) => r.respondedAt <= delta).length;
      setRespondedCount(count);
      if (count < POLL_RESPONSES.length) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [paused]);

  const percent = (respondedCount / TEAM.size) * 100;
  const allDone = respondedCount === TEAM.size;

  // Auto advance shortly after all responded
  useEffect(() => {
    if (allDone) {
      const t = setTimeout(() => goto('S5'), 1400);
      return () => clearTimeout(t);
    }
  }, [allDone, goto]);

  // Live partial tally per slot
  const slotTally = POLL_SLOTS.map((s) => {
    const yes = POLL_RESPONSES.filter((r) => r.respondedAt <= elapsed && r.availability[s.id]).length;
    return { slot: s, yes };
  });

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar />
      <div className="max-w-[1100px] mx-auto px-8 py-10">
        <Badge tone="brand">4단계 / 5단계</Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">팀원들의 응답을 기다리고 있어요.</h1>
        <p className="text-[15px] text-ink-500 mt-1">응답이 들어오는 대로 결과를 실시간으로 정리해드릴게요.</p>

        <div className="grid grid-cols-[1fr_360px] gap-6 mt-8">
          <div className="space-y-4">
            {/* Progress */}
            <Card className="p-7">
              <div className="flex items-baseline justify-between mb-4">
                <div className="text-[18px] font-bold text-ink-900">진행률</div>
                <div className="text-[14px] text-ink-500 tabular">
                  <span className="text-ink-900 font-bold text-[24px] tabular">{respondedCount}</span>
                  <span className="mx-1">/</span>
                  <span>{TEAM.size}명 응답</span>
                </div>
              </div>
              <div className="h-3 bg-ink-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-brand-500 rounded-full"
                />
              </div>

              {/* Member avatars */}
              <div className="flex flex-wrap gap-2 mt-5">
                {TEAM.members.map((m, idx) => {
                  const resp = POLL_RESPONSES.find((r) => r.memberIndex === idx);
                  const done = resp ? resp.respondedAt <= elapsed : false;
                  return (
                    <motion.div
                      key={m.name}
                      animate={{ scale: done ? 1 : 0.96 }}
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center text-[18px] transition-colors ${
                        done ? 'bg-emerald-50' : 'bg-ink-100'
                      }`}
                      title={m.name}
                    >
                      <span className={done ? '' : 'opacity-40'}>{m.emoji}</span>
                      {done && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                        >
                          <IconCheck size={10} strokeWidth={3} />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </Card>

            {/* Partial tally */}
            <Card className="p-7">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-4">실시간 부분 집계 · 일정</div>
              <div className="space-y-3">
                {slotTally.map(({ slot, yes }) => {
                  const pct = (yes / TEAM.size) * 100;
                  return (
                    <div key={slot.id}>
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="text-[13px] text-ink-700"><span className="font-semibold">{slot.date}</span> · {slot.time}</div>
                        <div className="text-[12px] text-ink-500 tabular">{yes}/{TEAM.size}</div>
                      </div>
                      <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.3 }}
                          className={`h-full rounded-full ${yes === TEAM.size ? 'bg-emerald-500' : 'bg-brand-500'}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="space-y-3">
            <Card className="p-5">
              <div className="flex items-center gap-2 text-ink-700 text-[13px] mb-2"><IconClock size={14} /> 마감까지</div>
              <div className="text-[28px] font-bold text-ink-900 tabular">47:12:30</div>
              <div className="text-[12px] text-ink-500 mt-1">5/18 (일) 오후 3:24</div>
            </Card>

            <Card className="p-5 space-y-2">
              <Button size="md" variant="weak" className="w-full">
                <IconSend size={14} /> 미응답자에게 리마인드 보내기
              </Button>
              <Button size="md" variant="ghost" className="w-full" onClick={() => goto('S5')}>
                지금 결과로 진행
              </Button>
            </Card>

            <Card className="p-5">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-2">최근 응답</div>
              <AnimatePresence mode="popLayout">
                {POLL_RESPONSES.filter((r) => r.respondedAt <= elapsed)
                  .slice(-4)
                  .reverse()
                  .map((r) => {
                    const m = TEAM.members[r.memberIndex];
                    return (
                      <motion.div
                        key={r.memberIndex}
                        layout
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 py-1.5 border-b border-ink-100 last:border-0"
                      >
                        <span>{m.emoji}</span>
                        <span className="text-[12px] text-ink-700 font-semibold">{m.name}</span>
                        <span className="text-[11px] text-ink-500 ml-auto">방금</span>
                      </motion.div>
                    );
                  })}
              </AnimatePresence>
            </Card>
          </div>
        </div>

        {allDone && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex justify-end">
            <Button variant="primary" size="xl" onClick={() => goto('S5')}>
              결과 정리 보기 <IconArrowRight size={16} />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
