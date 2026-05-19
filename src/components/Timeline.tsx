import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export type TimelineNode = {
  key: 'A' | 'B' | 'C' | 'D';
  label: string;
  place?: string;
  time?: string;
  image?: string;
  highlight?: boolean;
  empty?: boolean;
};

export function Timeline({
  nodes,
  size = 'md',
  className = '',
}: {
  nodes: TimelineNode[];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dot = size === 'lg' ? 'w-10 h-10 text-[14px]' : size === 'md' ? 'w-8 h-8 text-[13px]' : 'w-6 h-6 text-[11px]';
  const txt = size === 'lg' ? 'text-[14px]' : 'text-[13px]';

  return (
    <div className={`flex items-stretch ${className}`}>
      {nodes.map((n, i) => (
        <div key={n.key} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-2 flex-1">
            <motion.div
              layout
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center justify-center rounded-full font-bold ${dot} ${
                n.empty
                  ? 'bg-ink-100 text-ink-400'
                  : n.highlight
                  ? 'bg-brand-500 text-white shadow-elev'
                  : 'bg-ink-900 text-white'
              }`}
            >
              {n.key}
            </motion.div>
            <div className="text-center">
              <div className={`font-semibold text-ink-900 leading-tight ${txt}`}>{n.label}</div>
              {n.place && <div className="text-[12px] text-ink-500 mt-0.5">{n.place}</div>}
              {n.time && <div className="text-[12px] text-ink-700 mt-0.5 tabular">{n.time}</div>}
            </div>
          </div>
          {i < nodes.length - 1 && (
            <div className="flex-1 h-[2px] bg-ink-200 mx-2 mb-10 relative">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ delay: i * 0.05 + 0.2, duration: 0.5 }}
                className="absolute top-0 left-0 h-full bg-ink-300"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function NavBar({ left, right }: { left?: ReactNode; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/85 border-b border-ink-200">
      <div className="max-w-[1440px] mx-auto h-[60px] px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-brand-500 text-white flex items-center justify-center font-bold">팀</div>
          <div className="font-bold text-ink-900">Concierge Agent</div>
          {left}
        </div>
        <div className="flex items-center gap-3">{right}</div>
      </div>
    </header>
  );
}
