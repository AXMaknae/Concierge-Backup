import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { REFERENCES } from '@/data/references';
import { TEAM } from '@/data/team';
import { DietaryOption } from '@/data/poll';

export type ScreenId = 'S0' | 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'S7-1' | 'S7-2' | 'S8' | 'S9';

export type FlowState = {
  selectedReferenceId: string;
  dateWindow: '다음 주' | '2주 내' | '한 달 내' | '직접 지정';
  mealsIncluded: 'dinner-only' | 'after-only' | 'both' | 'none';
  budgetPerPerson: number;
  partySize: number;
  slackChannel: string;
  pollDeadlineHours: number;
  remindNonResponders: boolean;
  vibePref: '조용한' | '활동적' | '식사·문화';
  dietaryNotes: DietaryOption[];
  pickedCId?: string;
  pickedBIds: string[];
  pickedDIds: string[];
};

const INITIAL: FlowState = {
  selectedReferenceId: REFERENCES[0].id,
  dateWindow: '다음 주',
  mealsIncluded: 'both',
  budgetPerPerson: 80000,
  partySize: TEAM.size,
  slackChannel: '#design-product',
  pollDeadlineHours: 48,
  remindNonResponders: true,
  vibePref: '조용한',
  dietaryNotes: ['비건', '갑각류 알레르기'],
  pickedCId: undefined,
  pickedBIds: ['b1'],
  pickedDIds: ['d1'],
};

type Ctx = {
  screen: ScreenId;
  goto: (s: ScreenId) => void;
  state: FlowState;
  set: <K extends keyof FlowState>(k: K, v: FlowState[K]) => void;
  patch: (partial: Partial<FlowState>) => void;
  reset: () => void;
};

const FlowCtx = createContext<Ctx | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>('S0');
  const [state, setState] = useState<FlowState>(INITIAL);

  const set = useCallback(<K extends keyof FlowState>(k: K, v: FlowState[K]) => {
    setState((s) => ({ ...s, [k]: v }));
  }, []);
  const patch = useCallback((partial: Partial<FlowState>) => {
    setState((s) => ({ ...s, ...partial }));
  }, []);
  const goto = useCallback((s: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setScreen(s);
  }, []);
  const reset = useCallback(() => {
    setState(INITIAL);
    setScreen('S0');
  }, []);

  return <FlowCtx.Provider value={{ screen, goto, state, set, patch, reset }}>{children}</FlowCtx.Provider>;
}

export function useFlow() {
  const ctx = useContext(FlowCtx);
  if (!ctx) throw new Error('FlowProvider missing');
  return ctx;
}
