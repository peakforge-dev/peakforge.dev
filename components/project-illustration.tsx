import type { Project } from "@/lib/data";

// Editorial product illustrations, not screenshots of the applications.
// A shared viewBox keeps every detail crisp at all card sizes.
export function ProjectIllustration({ kind, name }: {
  kind: NonNullable<Project["illustration"]>;
  name: string;
}) {
  const palettes = {
    light: ["#f3efe6", "#b28432", "LICHT / MESSUNG"],
    timing: ["#eaf0f5", "#526b8e", "ZEIT / KOORDINATION"],
    code: ["#efedf5", "#7b6a9c", "IDEEN / EIGENE PROJEKTE"],
    game: ["#e9efec", "#487866", "HOENN / EIN WEIHNACHTSABENTEUER"],
    seeds: ["#edf1e7", "#657b48", "SAATGUT / IM RHYTHMUS DER NATUR"],
  };
  const [background, accent, label] = palettes[kind];
  return (
    <svg viewBox="0 0 600 375" className="project-illustration h-full w-full" role="img" aria-label={`${name} — ${label.toLowerCase()} – Illustration`}>
      <rect width="600" height="375" fill={background} />
      <g fill="none" stroke={accent} strokeOpacity=".08">
        {[100, 200, 300, 400, 500].map(x => <path key={x} d={`M${x} 0V375`} />)}
        {[75, 150, 225, 300].map(y => <path key={y} d={`M0 ${y}H600`} />)}
      </g>
      <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fill={accent}>
        <text x="32" y="35" fontSize="10" letterSpacing="1.8">{label}</text>
        <text x="568" y="35" fontSize="10" textAnchor="end">PF / 0{["game", "light", "seeds", "timing", "code"].indexOf(kind) + 1}</text>
      </g>
      {kind === "light" && <>
        <circle cx="300" cy="197" r="138" fill="none" stroke={accent} strokeOpacity=".18" />
        <circle cx="300" cy="197" r="116" fill="none" stroke={accent} strokeOpacity=".18" />
        <path d="M170 270 A148 148 0 0 1 430 270" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="1 10" />
        <rect x="232" y="83" width="146" height="240" rx="25" fill="#c8beaa" opacity=".2" />
        <rect x="225" y="75" width="150" height="240" rx="25" fill="#fcfbf7" stroke="#d8d1c2" />
        <rect x="277" y="87" width="46" height="5" rx="2.5" fill="#d9d4c8" />
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="300" cy="135" r="10" />
          {Array.from({length:8}, (_,i) => <path key={i} d="M300 117V113" transform={`rotate(${i*45} 300 135)`} />)}
        </g>
        <text x="300" y="190" textAnchor="middle" fill="#39372f" fontSize="31" fontWeight="500" letterSpacing="-1">12’400</text>
        <text x="300" y="211" textAnchor="middle" fill="#8d8675" fontSize="9" letterSpacing="2">BELEUCHTUNG · LX</text>
        <path d="M247 258H353" stroke="#e6e0d4" />
        <path d="M247 258L260 252L272 256L283 236L294 243L306 229L319 234L331 218L344 222L353 215" fill="none" stroke={accent} strokeWidth="2" />
        <circle cx="353" cy="215" r="3" fill={accent} />
        <rect x="264" y="282" width="72" height="3" rx="1.5" fill="#d9d4c8" />
      </>}
      {kind === "timing" && <>
        <rect x="95" y="90" width="422" height="225" rx="12" fill="#536781" opacity=".09" />
        <rect x="87" y="82" width="426" height="225" rx="12" fill="#fbfcfd" stroke="#cfdae4" />
        <path d="M87 126H513" stroke="#e3e9ef" />
        <g fill="#697d93" fontSize="10" fontFamily="ui-monospace, monospace">
          <text x="110" y="109">KOORDINATION</text><text x="488" y="109" textAnchor="end">T — 00:00</text>
          <text x="112" y="161">01</text><text x="112" y="209">02</text><text x="112" y="257">03</text>
        </g>
        {[156,204,252].map(y => <path key={y} d={`M155 ${y}H485`} stroke="#e5eaf0" />)}
        {[205,275,345,415,485].map(x => <path key={x} d={`M${x} 143V279`} stroke="#edf0f4" />)}
        <rect x="177" y="148" width="168" height="16" rx="4" fill="#d3dfec" />
        <rect x="240" y="196" width="105" height="16" rx="4" fill="#a9bed6" />
        <rect x="294" y="244" width="51" height="16" rx="4" fill={accent} />
        <path d="M345 137V280" stroke={accent} strokeDasharray="3 4" />
        {[156,204,252].map(y => <circle key={y} cx="345" cy={y} r="4" fill="#fbfcfd" stroke={accent} strokeWidth="2" />)}
        <path d="M389 174l14 8v17c0 11-14 19-14 19s-14-8-14-19v-17z" fill="#eaf0f5" stroke="#839ab4" />
        <path d="m382 195 5 5 9-11" fill="none" stroke={accent} strokeWidth="2" />
      </>}
      {kind === "code" && <>
        <rect x="104" y="94" width="410" height="220" rx="12" fill="#514464" opacity=".1" />
        <rect x="86" y="80" width="428" height="220" rx="12" fill="#fcfbfe" stroke="#d8d2e4" />
        <path d="M86 121H514" stroke="#e8e3ee" />
        {[109,124,139].map(x => <circle key={x} cx={x} cy="101" r="3" fill="#c6bed4" />)}
        <text x="489" y="105" textAnchor="end" fill="#8a7d9c" fontSize="9" fontFamily="ui-monospace, monospace">peakforge / projekte</text>
        <rect x="103" y="140" width="92" height="140" rx="5" fill="#f1eef6" />
        {[158,183,208,233].map((y,i) => <g key={y} fill={accent} opacity={i===0 ? .8 : .25}><rect x="116" y={y-5} width="7" height="7" rx="1.5" /><rect x="133" y={y-3} width={i%2 ? 31 : 44} height="3" rx="1.5" /></g>)}
        <g fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m266 157-17 16 17 16m63-32 17 16-17 16m-22-24-10 31" />
        </g>
        <g fill="#c6bdd6"><rect x="231" y="215" width="178" height="5" rx="2.5" /><rect x="231" y="232" width="116" height="5" rx="2.5" /><rect x="231" y="249" width="147" height="5" rx="2.5" /></g>
        <rect x="425" y="238" width="63" height="35" rx="6" fill="#eee9f5" />
        <path d="M447 255h19m-6-6 6 6-6 6" fill="none" stroke={accent} strokeWidth="1.5" />
      </>}
      {kind === "game" && <>
        <circle cx="300" cy="190" r="136" fill="none" stroke={accent} strokeOpacity=".12" />
        <rect x="186" y="94" width="244" height="220" rx="15" fill="#375447" opacity=".12" />
        <path d="M190 83H410V104H424V291Q424 306 409 306H191Q176 306 176 291V104H190Z" fill="#fafbf8" stroke="#bccdc3" strokeWidth="2" />
        <path d="M202 96H398M202 104H398" stroke="#d4ded5" strokeWidth="3" />
        <rect x="197" y="123" width="206" height="140" rx="7" fill="#d6e4d8" stroke="#c1d2c3" />
        <g shapeRendering="crispEdges">
          <path d="M198 229h24v-12h22v-14h25v-16h24v16h20v14h29v-12h24v17h36v40H198Z" fill="#a7c3ae" />
          <path d="M198 248h42v-12h25v12h22v-13h34v-13h27v12h24v15h30v13H198Z" fill="#789e86" />
          <path d="M198 229h24v-12h22v-14h25v-16h24v16h20v14h29v-12h24v17h36v6h-42v-17h-12v12h-41v-14h-20v-16h-12v16h-25v14h-22v12h-30Z" fill="#f8faf5" />
          <path d="M283 262v-14h12v-13h13v-13h12v-12h12v13h-12v13h-13v13h-12v13Z" fill="#edf0d5" />
          <rect x="365" y="140" width="16" height="16" fill="#f7f4da" />
          <path d="M215 143h3v3h-3zm25 24h3v3h-3zm112 20h3v3h-3zm31 13h3v3h-3z" fill="#fff" />
          <rect x="238" y="234" width="19" height="17" fill="#ac6558" />
          <path d="M246 234h3v17h-3zm-8 6h19v3h-19z" fill="#f5e5ba" />
        </g>
        <text x="300" y="163" textAnchor="middle" fill="#3d6550" fontFamily="ui-monospace, monospace" fontSize="14" letterSpacing="3">POKÉMON</text>
        <text x="300" y="193" textAnchor="middle" fill="#2e5140" fontFamily="ui-monospace, monospace" fontSize="30" fontWeight="700" letterSpacing="6">HOHO</text>
        <text x="300" y="286" textAnchor="middle" fill="#6e8978" fontFamily="ui-monospace, monospace" fontSize="9" letterSpacing="2">ROM-HACK · DEUTSCH</text>
        <path d="m291 317 9 7 9-7" fill="none" stroke={accent} strokeOpacity=".4" />
      </>}
      {kind === "seeds" && <>
        <circle cx="300" cy="190" r="131" fill="none" stroke={accent} strokeOpacity=".12" />
        <g transform="rotate(-12 225 195)">
          <rect x="153" y="96" width="148" height="207" rx="7" fill="#dbe3ce" stroke="#bdcba9" />
          <path d="M153 120H301M153 279H301" stroke="#bdcba9" />
          <path d="M188 245C191 205 218 205 226 166M218 209C185 211 176 192 179 180c25-1 42 9 39 29M224 183c-1-29 18-42 36-42 5 24-12 41-36 42" fill="#a6ba8a" stroke="#7c9660" strokeWidth="2" />
        </g>
        <rect x="251" y="90" width="167" height="221" rx="8" fill="#53673b" opacity=".1" />
        <rect x="242" y="82" width="168" height="221" rx="8" fill="#fcfcf6" stroke="#c7d2b6" />
        <path d="M242 110H410M242 274H410" stroke="#e0e5d5" />
        <text x="326" y="101" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill={accent} letterSpacing="2">SEEDBASE</text>
        <path d="M326 224V173M326 194c-35 2-49-18-46-38 27-3 46 12 46 38M326 179c0-33 20-51 43-49 4 29-14 48-43 49" fill="#b7cba1" stroke="#708c50" strokeWidth="2" />
        <path d="M309 226H343" stroke="#708c50" strokeWidth="2" strokeLinecap="round" />
        <g fill="#aaba93">{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><rect key={i} x={266+i*10} y="250" width="6" height="8" rx="1" opacity={i>1&&i<6?1:.25} />)}</g>
        <text x="326" y="291" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill={accent} letterSpacing="1.5">SAMMELN · PLANEN · SÄEN</text>
        <g fill="#9f8b65"><ellipse cx="184" cy="306" rx="5" ry="8" transform="rotate(-35 184 306)" /><ellipse cx="207" cy="317" rx="5" ry="8" transform="rotate(30 207 317)" /><ellipse cx="224" cy="301" rx="4" ry="7" transform="rotate(55 224 301)" /></g>
      </>}
      <path d="M32 343H56" stroke={accent} strokeOpacity=".5" />
      <text x="66" y="347" fontFamily="ui-monospace, monospace" fontSize="9" letterSpacing="1" fill={accent}>PEAKFORGE</text>
    </svg>
  );
}
