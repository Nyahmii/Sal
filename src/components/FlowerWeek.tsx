import type { DailyCheckIn } from '../types';
import { format, startOfWeek, addDays } from 'date-fns';

/** This week's check-ins as a white flower: each day you check in, a petal opens. */
export default function FlowerWeek({ checkIns }: { checkIns: DailyCheckIn[] }) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const monday = startOfWeek(new Date(), { weekStartsOn: 1 });
  const logged = new Set(checkIns.map((c) => c.date));
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(monday, i);
    const key = format(day, 'yyyy-MM-dd');
    const angle = (i * 2 * Math.PI) / 7;
    return {
      key,
      letter: format(day, 'EEEEE'),
      bloomed: logged.has(key),
      degrees: (i * 360) / 7,
      x: Math.sin(angle) * 45,
      y: -Math.cos(angle) * 45,
    };
  });
  const open = days.filter((d) => d.bloomed).length;
  const message =
    open === 7 ? 'Your flower is in full bloom!'
    : open === 0 ? 'Check in today to open your first petal.'
    : `${open} of 7 petals open. Each daily check-in opens one.`;

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className="sal-week shrink-0 rounded-2xl p-1.5">
        <svg width="124" height="124" viewBox="-68 -68 136 136" role="img" aria-label={`${open} of 7 days checked in this week`}>
          {days.map((d) => (
            <g key={d.key}>
              <path
                d="M0-14C-20-27-25-59 0-64 25-59 20-27 0-14Z"
                transform={`rotate(${d.degrees})`}
                className="sal-petal"
                data-bloomed={d.bloomed}
                data-today={d.key === today}
              />
              <text x={d.x} y={d.y} className="sal-petal-letter" data-bloomed={d.bloomed}>{d.letter}</text>
            </g>
          ))}
          <circle r="13" fill="#8bd3db" />
        </svg>
      </div>
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-gray-800">This week</h2>
        <p className="text-sm text-gray-500 mt-1">{message}</p>
      </div>
    </div>
  );
}
