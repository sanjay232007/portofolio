import type { Project } from "@/types/portfolio";
import { Simulation } from "@/components/interactive/simulation";

function MovieDiagram() {
  return (
    <svg viewBox="0 0 440 244" fill="none" aria-hidden="true">
      <g className="plane">
        <rect x="40" y="20" width="360" height="204" rx="13" fill="#101126" stroke="#585295" />
        <path d="M40 49H400" stroke="#38385c" />
        {[57, 67, 77].map(x => <circle key={x} cx={x} cy="35" r="2.4" fill="#a59bfa" />)}
        <rect x="61" y="65" width="318" height="33" rx="7" stroke="currentColor" fill="#1d1e40" />
        <circle cx="80" cy="80" r="5.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="m84 84 5 5" stroke="currentColor" strokeWidth="2" />
        <text x="102" y="86" fontSize="13" fill="#dddafc">Search movies</text>
        <path className="signal" strokeDasharray="8 3" d="M350 80h12m-5 -5 5 5-5 5" stroke="var(--accent)" strokeWidth="2" />
        {["#998bff", "#469bc3", "#d68cae", "#727bfa"].map((color, i) => (
          <g key={color} transform={`translate(${61 + 82 * i} 115)`}>
            <g className="poster" style={{ animationDelay: 110 * i + "ms" }}>
              <rect width="71" height="76" rx="5" fill={color} opacity=".22" />
              <circle cx={i % 2 ? 46 : 26} cy={25 + i * 4} r={13 + i} fill={color} />
              <path d={i % 2 ? "M0 62 22 30 71 67V76H0Z" : "M0 70 47 25 71 54V76H0Z"} fill={color} opacity=".65" />
              <path d="M0 68 19 48 71 72V76H0Z" fill="#0c1022" opacity=".75" />
              <path d="M2 86H48m5 0h12" stroke={color} strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

const fingers = [
  [[117,183],[95,157],[73,137],[60,116],[61,101]],
  [[117,183],[111,115],[108,85],[106,62],[105,43]],
  [[117,183],[140,109],[141,78],[142,54],[142,30]],
  [[117,183],[166,115],[171,90],[175,68],[178,50]],
  [[117,183],[189,131],[203,109],[212,94],[220,81]],
];

function HandDiagram() {
  return (
    <svg viewBox="0 0 440 244" fill="none" stroke="currentColor" aria-hidden="true">
      <path opacity=".5" d="M32 52V24H60M32 183v28h28M209 25h28v28m0 130v28h-28"/>
      <g className="plane">
        <path fill="currentColor" fillOpacity=".05" strokeOpacity=".55" d="M95 207Q93 175 73 155L48 112Q47 84 66 94L96 126L93 45Q103 21 115 42L126 100L131 29Q142 7 153 29L154 96L168 45Q181 26 190 51L182 113L210 72Q230 63 232 86L200 151Q178 195 157 209"/>
        {fingers.map((finger,i) => (
          <g key={i}>
            <polyline points={finger.map(point => point.join(",")).join(" ")} strokeOpacity=".8" />
            {finger.slice(1).map(([x,y],j) => <circle key={x} cx={x} cy={y} r={j===3 ? 4 : 3} fill="#102535" strokeWidth="1.6" />)}
          </g>
        ))}
        <path d="M95 157 111 115 140 109 166 115 189 131" />
        <circle cx="117" cy="183" r="4" fill="currentColor" />
        <circle className="signal" cx="105" cy="43" r="13" strokeWidth="2" strokeDasharray="6 4" />
      </g>
      <path d="M120 43H250L294 87" strokeDasharray="4 5" opacity=".65" />
      <rect x="270" y="76" width="144" height="100" rx="9" fill="#0e1d2b" strokeOpacity=".65" />
      <path d="M342 176v14m-24 0h48M270 159h144" opacity=".7" />
      <g transform="translate(340 113)">
        <g className="pointer-mark">
          <circle r="13" opacity=".65" />
          <path d="M0 0 5 27 11 19 18 30 23 27 16 16 26 15Z" fill="currentColor" stroke="#0b3843" />
        </g>
      </g>
    </svg>
  );
}

export function ProjectDiagram({ kind }: { kind: Project["illustration"] }) {
  return (
    <Simulation label={kind === "movie" ? "movie search" : "gesture tracking"} kind={kind}>
      {kind === "movie" ? <MovieDiagram /> : <HandDiagram />}
    </Simulation>
  );
}

const layers = [[28, 68], [15, 48, 81], [28, 68]];

export function DomainDiagram({ kind }: { kind: string }) {
  return (
    <div className="diagram-field">
      <svg viewBox="0 0 240 96" stroke="currentColor" fill="none" strokeWidth="1.6" aria-hidden="true">
        {kind === "ai" ? layers.map((layer, i) => (
          <g key={i}>
            {layer.map(y => (
              <g key={y}>
                {layers[i+1]?.map(next => <path key={next} className="wire-path" d={`M${25+92*i} ${y}l92 ${next-y}`} />)}
                <circle className="node" cx={25+92*i} cy={y} r="6" fill="var(--secondary)" />
              </g>
            ))}
          </g>
        )) : kind === "web" ? (
          <g>
            <rect x="8" y="26" width="51" height="43" rx="5" />
            <path d="M8 37h51M15 32h5m5 0h3M18 48h26m-26 9h15" />
            {[27,52].map(y => <rect key={y} x="98" y={y} width="44" height="18" rx="4" />)}
            <path d="M104 36h6m-6 25h6M181 33v31a23 8 0 0 0 46 0V33M181 49a23 8 0 0 0 46 0" />
            <ellipse cx="204" cy="33" rx="23" ry="8" />
            <path className="wire-path" d="M59 39H98M142 39H181M181 57H142M98 57H59" />
          </g>
        ) : (
          <g>
            <path className="wire-path" d="M50 48H88V21H118M88 48V75H118M151 21H184V48H201M151 75H184V48" />
            {[[14,34],[118,7],[118,61],[201,34]].map(([x,y]) => (
              <g key={x+y}>
                <rect x={x} y={y} width="33" height="28" rx="5" className="node" />
                <path d={`M${x+8} ${y+10}h15m-15 7h9`} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
