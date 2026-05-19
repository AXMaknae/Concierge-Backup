import { useState } from 'react';
import { motion } from 'framer-motion';
import { useFlow } from '@/flow/FlowContext';
import { TEAM } from '@/data/team';
import { findC, B_CANDIDATES, D_CANDIDATES } from '@/data/candidates';
import { EVENT_FULL_LABEL, EVENT_DATE_LONG, EVENT_TIME_LABEL } from '@/data/poll';
import { Card, Button, Badge } from '@/components/ui';
import { NavBar } from '@/components/Timeline';
import { IconSlack, IconCalendar, IconCheck, IconSend, IconMapPin, IconClock, IconExternal, IconSparkles } from '@/components/Icon';

export function S9Notify() {
  const { state, goto, reset } = useFlow();
  const c = state.pickedCId ? findC(state.pickedCId) : findC('c1');
  const b = state.pickedBIds[0] ? B_CANDIDATES.find((x) => x.id === state.pickedBIds[0])! : B_CANDIDATES[0];
  const d = state.pickedDIds[0] ? D_CANDIDATES.find((x) => x.id === state.pickedDIds[0])! : D_CANDIDATES[0];
  const [sent, setSent] = useState(false);

  const dietaryNotes = TEAM.members
    .filter((m) => m.vegan || m.shellfish)
    .map((m) => `${m.name}님 ${m.vegan ? '비건' : '갑각류 X'} 메뉴`)
    .join(' / ');

  return (
    <div className="bg-ink-50 min-h-screen">
      <NavBar />
      <div className="max-w-[1100px] mx-auto px-8 py-10">
        <Badge tone="success"><IconCheck size={11} strokeWidth={3} /> 예약 완료</Badge>
        <h1 className="text-[28px] font-bold text-ink-900 mt-2">팀에게 공지를 보낼게요.</h1>
        <p className="text-[15px] text-ink-500 mt-1">Slack 메시지와 Outlook 일정이 함께 발송돼요. 전송 전 한 번만 확인해주세요.</p>

        <div className="grid grid-cols-2 gap-5 mt-8">
          {/* Slack preview */}
          <Card className="overflow-hidden">
            <div className="px-5 py-3 bg-[#4A154B] text-white flex items-center gap-2">
              <IconSlack size={16} />
              <div className="text-[13px] font-semibold">Slack · {state.slackChannel}</div>
              <Badge tone="neutral">미리보기</Badge>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-brand-500 text-white flex items-center justify-center font-bold shrink-0">팀</div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <div className="font-bold text-ink-900 text-[14px]">Concierge Agent</div>
                    <Badge tone="neutral">APP</Badge>
                  </div>
                  <div className="text-[14px] text-ink-700 mt-2 leading-relaxed">
                    <p>🌿 5월 {TEAM.shortName} 회식 확정됐어요!</p>
                    <div className="mt-3 space-y-2 bg-ink-50 rounded-[12px] p-3">
                      <Row icon={<IconCalendar size={13} />} text={EVENT_FULL_LABEL} />
                      <Row icon={<IconMapPin size={13} />} text={`B · ${b.name} → C · ${c.name} → D · ${d.name}`} />
                      <Row icon={<IconClock size={13} />} text={`집결: 18:30 ${b.name} (${b.area})`} />
                    </div>
                    {dietaryNotes && (
                      <div className="mt-3 text-[12px] text-ink-600">
                        <strong>🌱 식사 배려:</strong> {dietaryNotes} 따로 준비돼있어요.
                      </div>
                    )}
                    <div className="mt-2 text-[12px] text-ink-600">
                      <strong>💳 결제:</strong> 회사 카드로 일괄 처리됨
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <div className="pill bg-brand-50 text-brand-700">📍 길찾기</div>
                    <div className="pill bg-ink-100 text-ink-700">캘린더 추가</div>
                    <div className="pill bg-ink-100 text-ink-700">취소 요청</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Outlook calendar invite */}
          <Card className="overflow-hidden">
            <div className="px-5 py-3 bg-[#0078D4] text-white flex items-center gap-2">
              <IconCalendar size={16} />
              <div className="text-[13px] font-semibold">Outlook · 일정 초대</div>
              <Badge tone="neutral">미리보기</Badge>
            </div>
            <div className="p-5">
              <div className="text-[18px] font-bold text-ink-900">[회식] {TEAM.shortName} · {c.name}</div>
              <div className="mt-3 space-y-2 text-[13px] text-ink-700">
                <Row icon={<IconCalendar size={13} />} text={`${EVENT_DATE_LONG} ${EVENT_TIME_LABEL}`} />
                <Row icon={<IconMapPin size={13} />} text={`시작: ${b.name} (${b.area})`} />
                <Row icon={<IconClock size={13} />} text="총 4시간" />
              </div>

              <div className="mt-4 pt-4 border-t border-ink-100">
                <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-2">참석자 ({TEAM.size}명)</div>
                <div className="flex flex-wrap gap-1.5">
                  {TEAM.members.map((m, i) => (
                    <motion.div
                      key={m.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      title={m.name}
                      className="w-8 h-8 rounded-full bg-ink-100 text-[14px] flex items-center justify-center"
                    >
                      {m.emoji}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-ink-100">
                <div className="text-[12px] font-bold text-ink-400 uppercase tracking-wider mb-2">설명</div>
                <div className="text-[12px] text-ink-600 leading-relaxed">
                  18:30 {b.name} 모임 (저녁) → 20:00 {c.name} ({c.signature}) → 21:45 {d.name} (애프터). 결제는 회사 카드로 일괄.
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Button variant="ghost" size="xl" onClick={reset}>처음으로</Button>
          <Button
            variant={sent ? 'weak' : 'primary'}
            size="xl"
            disabled={sent}
            onClick={() => setSent(true)}
          >
            {sent ? <><IconCheck size={16} strokeWidth={3} /> 발송 완료</> : <><IconSend size={16} /> 팀에 발송</>}
          </Button>
        </div>

        {sent && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mx-auto flex items-center justify-center mb-4">
                <IconCheck size={32} strokeWidth={3} />
              </div>
              <div className="text-[20px] font-bold text-ink-900">팀에게 잘 전달됐어요.</div>
              <div className="text-[14px] text-ink-500 mt-1">Slack 스레드와 Outlook 일정 링크를 채널에 핀했어요.</div>
              <div className="mt-5 flex gap-2 justify-center">
                <Button variant="ghost" size="md"><IconExternal size={14} /> Slack 스레드 열기</Button>
                <Button variant="ghost" size="md"><IconExternal size={14} /> 일정 보기</Button>
              </div>
              <div className="mt-6 text-[12px] text-ink-500 inline-flex items-center gap-1">
                <IconSparkles size={12} className="text-brand-500" /> 다음 회식은 90일 후에 다시 추천해드릴게요.
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Row({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-[13px] text-ink-700">
      <span className="text-ink-400">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
