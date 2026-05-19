import { useFlow } from '@/flow/FlowContext';
import { TEAM } from '@/data/team';
import { POLL_SLOTS, DIETARY_OPTIONS, POLL_DEADLINE_LABEL } from '@/data/poll';
import { Button, Card, Badge } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconArrowLeft, IconSlack, IconClock, IconSend, IconCheck } from '@/components/Icon';
import { motion } from 'framer-motion';

export function S3PollPreview() {
  const { state, set, goto } = useFlow();

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar
        left={
          <button onClick={() => goto('S2')} className="ml-2 inline-flex items-center gap-1 text-[13px] text-ink-500 hover:text-ink-700">
            <IconArrowLeft size={14} /> 조건으로
          </button>
        }
      />

      <div className="max-w-[1240px] mx-auto px-8 py-10">
        <Badge tone="brand">3단계 / 5단계</Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">Poll을 미리 볼게요.</h1>
        <p className="text-[15px] text-ink-500 mt-1">이 메시지가 {state.slackChannel}로 전송돼요.</p>

        <div className="grid grid-cols-[1fr_360px] gap-6 mt-6">
          {/* Slack message preview */}
          <Card className="overflow-hidden">
            <div className="px-5 py-3 bg-[#4A154B] text-white flex items-center gap-2">
              <IconSlack size={16} />
              <div className="text-[13px] font-semibold">Slack · {state.slackChannel}</div>
              <div className="ml-auto text-[11px] opacity-70">방금</div>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-[8px] bg-brand-500 text-white flex items-center justify-center font-bold shrink-0">팀</div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <div className="font-bold text-ink-900 text-[14px]">Concierge Agent</div>
                    <Badge tone="neutral">APP</Badge>
                    <div className="text-[11px] text-ink-500">오후 3:24</div>
                  </div>
                  <div className="text-[14px] text-ink-700 mt-2 leading-relaxed">
                    <p>안녕하세요, {TEAM.shortName} 여러분 👋</p>
                    <p className="mt-1">{state.dateWindow} 회식 일정을 정하려고 해요. 2가지만 빠르게 답해주세요!</p>
                  </div>

                  {/* Q1 */}
                  <div className="mt-4 border border-ink-200 rounded-[12px] p-4">
                    <div className="text-[13px] font-bold text-ink-900 mb-3">
                      <span className="text-brand-600">Q1.</span> 가능한 일정을 모두 골라주세요 (다중 선택)
                    </div>
                    <div className="space-y-2">
                      {POLL_SLOTS.map((s) => (
                        <label key={s.id} className="flex items-center gap-2 p-2 rounded-[8px] hover:bg-ink-50">
                          <input type="checkbox" className="w-4 h-4 accent-brand-500" defaultChecked={s.id === 's1' || s.id === 's2'} />
                          <div className="flex-1 flex justify-between">
                            <span className="text-[13px] text-ink-700"><span className="font-semibold">{s.date}</span> · {s.time}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Q2 */}
                  <div className="mt-3 border border-ink-200 rounded-[12px] p-4">
                    <div className="text-[13px] font-bold text-ink-900 mb-3">
                      <span className="text-brand-600">Q2.</span> 음식 관련 알려주실 내용 있으신가요?
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {DIETARY_OPTIONS.map((d) => (
                        <button key={d} className={`pill ${d === '없음' ? 'bg-brand-50 text-brand-700' : 'bg-ink-100 text-ink-700'}`}>
                          {d}
                        </button>
                      ))}
                    </div>
                    <div className="text-[11px] text-ink-500 mt-3">선호 사항이 따로 있으면 댓글로 알려주셔도 좋아요.</div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-[12px] text-ink-500 inline-flex items-center gap-1">
                      <IconClock size={12} /> 응답 마감: {state.pollDeadlineHours}시간 후 ({POLL_DEADLINE_LABEL})
                    </div>
                    <div className="px-3 py-1.5 rounded-[8px] bg-brand-500 text-white text-[12px] font-semibold pointer-events-none">
                      답변하기
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Right: settings */}
          <div className="space-y-4">
            <Card className="p-5">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">받을 사람</div>
              <div className="text-[13px] text-ink-700 mb-3 font-semibold">{TEAM.name}</div>
              <div className="flex flex-wrap gap-1.5">
                {TEAM.members.map((m, i) => (
                  <motion.div
                    key={m.name}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    title={m.name}
                    className="w-9 h-9 rounded-full bg-ink-100 text-ink-700 text-[11px] font-bold flex items-center justify-center"
                  >
                    {m.emoji}
                  </motion.div>
                ))}
              </div>
              <div className="text-[12px] text-ink-500 mt-3">총 {TEAM.size}명</div>
            </Card>

            <Card className="p-5">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">응답 마감</div>
              <div className="space-y-2">
                {[24, 48, 72].map((h) => (
                  <label key={h} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="dl"
                      className="w-4 h-4 accent-brand-500"
                      checked={state.pollDeadlineHours === h}
                      onChange={() => set('pollDeadlineHours', h)}
                    />
                    <span className="text-[13px] text-ink-700">{h}시간 후 마감</span>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-3">미응답자 자동 리마인드</div>
              <button
                type="button"
                onClick={() => set('remindNonResponders', !state.remindNonResponders)}
                className="w-full flex items-center justify-between cursor-pointer"
                aria-pressed={state.remindNonResponders}
              >
                <span className="text-[13px] text-ink-700">24시간 후 자동 알림</span>
                <span
                  className={`w-10 h-6 rounded-full relative transition-colors ${
                    state.remindNonResponders ? 'bg-brand-500' : 'bg-ink-200'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
                      state.remindNonResponders ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </span>
              </button>
            </Card>

            <Button variant="primary" size="xl" className="w-full" onClick={() => goto('S4')}>
              <IconSend size={16} /> Slack으로 발송
            </Button>
            <div className="text-center text-[12px] text-ink-500 inline-flex items-center gap-1 w-full justify-center">
              <IconCheck size={12} className="text-emerald-500" /> 발송 후에도 응답을 실시간으로 볼 수 있어요.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
