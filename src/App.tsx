import { FlowProvider, useFlow } from './flow/FlowContext';
import { S0Discovery } from './screens/S0Discovery';
import { S1Reference } from './screens/S1Reference';
import { S2Customize } from './screens/S2Customize';
import { S3PollPreview } from './screens/S3PollPreview';
import { S4PollWait } from './screens/S4PollWait';
import { S5PollResult } from './screens/S5PollResult';
import { S6Reasoning } from './screens/S6Reasoning';
import { S7Candidates } from './screens/S7Candidates';
import { S8Booking } from './screens/S8Booking';
import { S9Notify } from './screens/S9Notify';

const SCREEN_MAP: Record<string, React.ComponentType> = {
  S0: S0Discovery,
  S1: S1Reference,
  S2: S2Customize,
  S3: S3PollPreview,
  S4: S4PollWait,
  S5: S5PollResult,
  S6: S6Reasoning,
  'S7-1': S7Candidates,
  'S7-2': S7Candidates,
  S8: S8Booking,
  S9: S9Notify,
};

function ScreenRouter() {
  const { screen } = useFlow();
  const Comp = SCREEN_MAP[screen];

  return (
    <div key={screen} className="min-h-screen animate-screenIn">
      <Comp />
    </div>
  );
}

export default function App() {
  return (
    <FlowProvider>
      <ScreenRouter />
    </FlowProvider>
  );
}
