import { type AstronomicalPositions } from "@/lib/astronomy";

interface BackDialProps {
  positions: AstronomicalPositions;
}

export function BackDial({ positions }: BackDialProps) {
  const metonicAngle = (positions.metonicMonth / 235) * 360 * 5;
  const sarosAngle = (positions.sarosMonth / 223) * 360 * 4;

  return (
    <div className="w-full space-y-4">
      <div className="w-full aspect-square relative flex items-center justify-center p-4">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          <defs>
            <radialGradient id="bronzeGradient2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(35 45% 55%)" />
              <stop offset="50%" stopColor="hsl(30 40% 35%)" />
              <stop offset="100%" stopColor="hsl(25 35% 25%)" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="400" height="200" fill="url(#bronzeGradient2)" rx="8" />
          <rect x="0" y="0" width="400" height="200" fill="hsl(165 30% 45% / 0.1)" rx="8" />
          <rect x="0" y="0" width="400" height="200" fill="none" stroke="hsl(25 50% 45%)" strokeWidth="2" rx="8" />

          <g transform="translate(100, 100)">
            <text x="0" y="-85" textAnchor="middle" className="fill-primary-foreground font-serif text-[10px]">
              Metonische Cyclus
            </text>
            
            {[1, 2, 3, 4, 5].map((turn) => (
              <circle
                key={turn}
                cx="0"
                cy="0"
                r={15 * turn}
                fill="none"
                stroke="hsl(30 35% 30%)"
                strokeWidth="1.5"
                strokeDasharray="2,2"
              />
            ))}

            <path
              d={`M 0 0 ${Array.from({ length: 236 }, (_, i) => {
                const angle = (i / 235) * Math.PI * 2 * 5 - Math.PI / 2;
                const radius = 15 + (i / 235) * 60;
                return `L ${Math.cos(angle) * radius} ${Math.sin(angle) * radius}`;
              }).join(' ')}`}
              fill="none"
              stroke="hsl(35 45% 45%)"
              strokeWidth="3"
            />

            <circle
              cx={Math.cos((metonicAngle - 90) * Math.PI / 180) * (15 + (positions.metonicMonth / 235) * 60)}
              cy={Math.sin((metonicAngle - 90) * Math.PI / 180) * (15 + (positions.metonicMonth / 235) * 60)}
              r="4"
              fill="hsl(45 100% 60%)"
              stroke="hsl(30 30% 20%)"
              strokeWidth="1"
            />

            <text x="0" y="90" textAnchor="middle" className="fill-primary-foreground font-mono text-[9px]">
              {positions.metonicMonth}/235
            </text>
          </g>

          <g transform="translate(300, 100)">
            <text x="0" y="-85" textAnchor="middle" className="fill-primary-foreground font-serif text-[10px]">
              Saros Cyclus
            </text>
            
            {[1, 2, 3, 4].map((turn) => (
              <circle
                key={turn}
                cx="0"
                cy="0"
                r={15 * turn}
                fill="none"
                stroke="hsl(30 35% 30%)"
                strokeWidth="1.5"
                strokeDasharray="2,2"
              />
            ))}

            <path
              d={`M 0 0 ${Array.from({ length: 224 }, (_, i) => {
                const angle = (i / 223) * Math.PI * 2 * 4 - Math.PI / 2;
                const radius = 15 + (i / 223) * 45;
                return `L ${Math.cos(angle) * radius} ${Math.sin(angle) * radius}`;
              }).join(' ')}`}
              fill="none"
              stroke="hsl(165 35% 45%)"
              strokeWidth="3"
            />

            <circle
              cx={Math.cos((sarosAngle - 90) * Math.PI / 180) * (15 + (positions.sarosMonth / 223) * 45)}
              cy={Math.sin((sarosAngle - 90) * Math.PI / 180) * (15 + (positions.sarosMonth / 223) * 45)}
              r="4"
              fill="hsl(0 0% 90%)"
              stroke="hsl(30 30% 20%)"
              strokeWidth="1"
            />

            <text x="0" y="90" textAnchor="middle" className="fill-primary-foreground font-mono text-[9px]">
              {positions.sarosMonth}/223
            </text>
          </g>
        </svg>

        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center pb-2">
          <p className="text-xs font-serif text-muted-foreground">Achterkant - Spiraal Wijzerplaten</p>
        </div>
      </div>
    </div>
  );
}
