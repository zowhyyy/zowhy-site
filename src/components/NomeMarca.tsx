"use client";

import { useId } from "react";

/** A máscara que ocupa o lugar do O em ZOWHY. Mede o mesmo que o O da Syncopate. */
export function MascaraO({ clara = false }: { clara?: boolean }) {
  const id = useId().replace(/:/g, "");
  const rosto = clara ? "#F4F2EF" : `url(#v${id})`;
  const traco = clara ? "#25201D" : "#FFFFFF";
  return (
    <svg className="mascara-o" viewBox="122.8 67.7 268.2 380.3" aria-hidden="true">
      <defs>
        <linearGradient id={`v${id}`} gradientUnits="userSpaceOnUse" x1="130" y1="70" x2="400" y2="450">
          <stop offset="0" stopColor="#C42F4C" />
          <stop offset=".55" stopColor="#97203A" />
          <stop offset="1" stopColor="#63101E" />
        </linearGradient>
      </defs>
      <path fill={rosto} fillRule="evenodd" d="M150 92C222 58 326 60 378 96C394 172 398 252 374 330C356 388 304 418 274 424C268 425 262 426 256 426C252 426 248 426 244 425C198 416 152 384 136 330C114 254 120 162 150 92ZM168 206C168 188 187 177 208 177C230 177 243 190 241 207C239 224 222 233 204 233C184 233 168 222 168 206ZM282 252Q330.2 228.6 360 184Q311.8 207.4 282 252Z" />
      <path className="mascara-gotas" fill={rosto} d="M210 410C217 414 221.5 420 221.5 428L221.5 435.2C218 438.4 218 448 226 448C234 448 234 438.4 230.5 435.2L230.5 428C230.5 420 235 414 242 410ZM278 408C285 412 290 418 290 426L290 423.1C287.5 425.7 287.5 433.5 294 433.5C300.5 433.5 300.5 425.7 298 423.1L298 426C298 418 303 412 310 408Z" />
      <g stroke={traco} strokeLinecap="round" fill="none">
        <g strokeWidth="11">
          <path d="M176 318H340" />
          <path d="M196 298V338M224 296V340M252 295V341M280 296V340M308 298V338" />
        </g>
        <g strokeWidth="6">
          <path d="M315.3 242.9L295.5 220.3" /><path d="M330.9 229.3L311.1 206.7" /><path d="M346.5 215.7L326.7 193.1" />
        </g>
      </g>
    </svg>
  );
}

/** ZOWHY com a máscara no O. Usa a mesma classe .logo (Syncopate, espaçamento 0,08). */
export function NomeMarca({ clara = false, copyright = true }: { clara?: boolean; copyright?: boolean }) {
  return (
    <>
      Z<MascaraO clara={clara} />WHY
      {copyright && <sup className="mono ml-0.5 align-top text-[0.5rem] tracking-normal text-vinho">©</sup>}
    </>
  );
}
