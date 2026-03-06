import { Users } from 'lucide-react';
import { EFFORT_LEVELS } from '@/src/constants';
import type { EffortLevel } from '@/src/types';

type Props = { levelId: EffortLevel | undefined; portions: number };

export function EffortBadge({ levelId, portions }: Props) {
  const effort = EFFORT_LEVELS[levelId ?? 'none'];
  return (
    <div className="flex flex-wrap gap-1">
      {effort.id !== 'none' && (
        <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[7px] font-bold uppercase tracking-widest shadow-sm ${effort.tagStyle}`}>
          <effort.icon size={8} />{effort.label}
        </div>
      )}
      {portions > 1 && (
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-stone-200 bg-white text-[7px] font-bold uppercase tracking-widest text-stone-500 shadow-sm">
          <Users size={8} /> {portions}p
        </div>
      )}
    </div>
  );
}
