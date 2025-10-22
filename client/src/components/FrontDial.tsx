import { type AstronomicalPositions } from "@/lib/astronomy";

interface FrontDialProps {
  positions: AstronomicalPositions;
}

const ZODIAC_SYMBOLS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
const EGYPTIAN_MONTHS = ["Thoth", "Phaophi", "Athyr", "Choiak", "Tybi", "Mechir", "Phamenoth", "Pharmuthi", "Pachons", "Payni", "Epiphi", "Mesore"];

export function FrontDial({ positions }: FrontDialProps) {
  return (
    <div className="w-full aspect-square relative flex items-center justify-center p-4">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <radialGradient id="bronzeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(35 45% 55%)" />
            <stop offset="50%" stopColor="hsl(30 40% 35%)" />
            <stop offset="100%" stopColor="hsl(25 35% 25%)" />
          </radialGradient>
          <radialGradient id="verdigrisAccent" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="transparent" />
            <stop offset="100%" stopColor="hsl(165 30% 45% / 0.2)" />
          </radialGradient>
          <filter id="emboss">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="1" dy="1" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.5" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="200" cy="200" r="195" fill="url(#bronzeGradient)" />
        <circle cx="200" cy="200" r="195" fill="url(#verdigrisAccent)" />
        <circle cx="200" cy="200" r="195" fill="none" stroke="hsl(25 50% 45%)" strokeWidth="3" />
        <circle cx="200" cy="200" r="185" fill="none" stroke="hsl(30 30% 20%)" strokeWidth="1" opacity="0.5" />

        <circle cx="200" cy="200" r="160" fill="none" stroke="hsl(30 40% 35%)" strokeWidth="2" filter="url(#emboss)" />
        
        {ZODIAC_SYMBOLS.map((symbol, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = 200 + Math.cos(angle) * 150;
          const y = 200 + Math.sin(angle) * 150;
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-primary-foreground font-serif text-xl"
              style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))' }}
            >
              {symbol}
            </text>
          );
        })}

        <circle cx="200" cy="200" r="130" fill="none" stroke="hsl(30 40% 35%)" strokeWidth="2" filter="url(#emboss)" />
        
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x1 = 200 + Math.cos(angle) * 120;
          const y1 = 200 + Math.sin(angle) * 120;
          const x2 = 200 + Math.cos(angle) * 125;
          const y2 = 200 + Math.sin(angle) * 125;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="hsl(30 30% 25%)"
              strokeWidth="2"
            />
          );
        })}

        {EGYPTIAN_MONTHS.slice(0, 12).map((month, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = 200 + Math.cos(angle) * 110;
          const y = 200 + Math.sin(angle) * 110;
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-primary-foreground font-serif text-[8px]"
              style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))' }}
            >
              {month.slice(0, 3)}
            </text>
          );
        })}

        <line
          x1="200"
          y1="200"
          x2={200 + Math.cos((positions.sun - 90) * Math.PI / 180) * 100}
          y2={200 + Math.sin((positions.sun - 90) * Math.PI / 180) * 100}
          stroke="hsl(45 100% 60%)"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 4px hsl(45 100% 50%))' }}
        />
        <circle
          cx={200 + Math.cos((positions.sun - 90) * Math.PI / 180) * 100}
          cy={200 + Math.sin((positions.sun - 90) * Math.PI / 180) * 100}
          r="8"
          fill="hsl(45 100% 60%)"
          style={{ filter: 'drop-shadow(0 0 6px hsl(45 100% 50%))' }}
        />

        <line
          x1="200"
          y1="200"
          x2={200 + Math.cos((positions.moon - 90) * Math.PI / 180) * 85}
          y2={200 + Math.sin((positions.moon - 90) * Math.PI / 180) * 85}
          stroke="hsl(0 0% 90%)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 3px hsl(0 0% 80%))' }}
        />
        <circle
          cx={200 + Math.cos((positions.moon - 90) * Math.PI / 180) * 85}
          cy={200 + Math.sin((positions.moon - 90) * Math.PI / 180) * 85}
          r="6"
          fill="hsl(0 0% 90%)"
          style={{ filter: 'drop-shadow(0 0 4px hsl(0 0% 80%))' }}
        />

        {[
          { angle: positions.mercury, radius: 70, color: "hsl(0 0% 55%)", letter: "M", name: "Mercurius" },
          { angle: positions.venus, radius: 75, color: "hsl(45 100% 65%)", letter: "V", name: "Venus" },
          { angle: positions.mars, radius: 80, color: "hsl(0 50% 55%)", letter: "M", name: "Mars" },
          { angle: positions.jupiter, radius: 90, color: "hsl(35 75% 60%)", letter: "J", name: "Jupiter" },
          { angle: positions.saturn, radius: 95, color: "hsl(30 65% 65%)", letter: "S", name: "Saturnus" },
        ].map((planet, i) => {
          const x = 200 + Math.cos((planet.angle - 90) * Math.PI / 180) * planet.radius;
          const y = 200 + Math.sin((planet.angle - 90) * Math.PI / 180) * planet.radius;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="7"
                fill={planet.color}
                stroke="hsl(30 30% 20%)"
                strokeWidth="1"
                style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.4))' }}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-serif font-bold text-[10px]"
                fill="hsl(30 30% 15%)"
                style={{ userSelect: 'none' }}
              >
                {planet.letter}
              </text>
            </g>
          );
        })}

        <circle cx="200" cy="200" r="5" fill="hsl(30 40% 30%)" stroke="hsl(35 50% 45%)" strokeWidth="1" />
      </svg>

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center pb-2">
        <p className="text-xs font-serif text-muted-foreground">Voorkant - Cosmos Wijzerplaat</p>
        <p className="text-xs font-mono text-foreground mt-1">{positions.zodiacSign}</p>
      </div>
    </div>
  );
}
