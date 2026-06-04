'use client';

/**
 * 치이카와 — 둥근 흰 몸통, 작고 둥근 귀, 점 눈, 볼터치
 * 귀를 먼저 그린 뒤 몸통으로 귀 밑부분을 덮어 자연스럽게 연결
 */
export function SvgChiikawa({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 120 156" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── 귀 (몸통보다 먼저) ── */}
      <ellipse cx="37" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="37" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>
      <ellipse cx="83" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="83" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>

      {/* ── 몸통 (귀 하단 덮음) ── */}
      <ellipse cx="60" cy="98" rx="50" ry="58" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>

      {/* ── 팔 ── */}
      <ellipse cx="11" cy="105" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(-28 11 105)"/>
      <ellipse cx="109" cy="105" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(28 109 105)"/>

      {/* ── 발 ── */}
      <ellipse cx="40"  cy="150" rx="18" ry="10" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"/>
      <ellipse cx="80"  cy="150" rx="18" ry="10" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"/>

      {/* ── 눈 ── */}
      <ellipse cx="45"  cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="48"  cy="83" r="2.8" fill="white"/>
      <ellipse cx="75"  cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="78"  cy="83" r="2.8" fill="white"/>

      {/* ── 코 ── */}
      <ellipse cx="60" cy="97" rx="4.5" ry="3.2" fill="#ffaabb"/>

      {/* ── 입 ── */}
      <path d="M51 107 Q60 117 69 107" stroke="#e090a8" strokeWidth="2.8"
        strokeLinecap="round" fill="none"/>

      {/* ── 볼 터치 ── */}
      <ellipse cx="30" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.45"/>
      <ellipse cx="90" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.45"/>
    </svg>
  );
}

/**
 * 하치와레 — 고양이 귀, 이마의 팔(八)자 마크, 수염
 * 몸통을 먼저 그리고 고양이 귀를 위에 올려 앞쪽에 보이게 함
 */
export function SvgHachiware({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 120 156" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── 몸통 ── */}
      <ellipse cx="60" cy="98" rx="50" ry="58" fill="#f4faff" stroke="#a8d8ee" strokeWidth="2.5"/>

      {/* ── 고양이 귀 (몸통 위에) ── */}
      {/* 왼쪽 귀 */}
      <path d="M19 9 L10 56 L50 44 Z"
        fill="#edf7ff" stroke="#90cce8" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M22 16 L15 52 L44 43 Z" fill="#c0e4f8"/>
      {/* 오른쪽 귀 */}
      <path d="M101 9 L110 56 L70 44 Z"
        fill="#edf7ff" stroke="#90cce8" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M98 16 L105 52 L76 43 Z" fill="#c0e4f8"/>

      {/* ── 팔(八)자 이마 마크 ── */}
      <path d="M60 45 L60 60 L45 74"
        stroke="#5880a8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M60 60 L75 74"
        stroke="#5880a8" strokeWidth="4" strokeLinecap="round" fill="none"/>

      {/* ── 팔 ── */}
      <ellipse cx="11" cy="105" rx="13" ry="8" fill="#f4faff" stroke="#a8d8ee" strokeWidth="2"
        transform="rotate(-28 11 105)"/>
      <ellipse cx="109" cy="105" rx="13" ry="8" fill="#f4faff" stroke="#a8d8ee" strokeWidth="2"
        transform="rotate(28 109 105)"/>

      {/* ── 발 ── */}
      <ellipse cx="40" cy="150" rx="18" ry="10" fill="#f4faff" stroke="#a8d8ee" strokeWidth="2"/>
      <ellipse cx="80" cy="150" rx="18" ry="10" fill="#f4faff" stroke="#a8d8ee" strokeWidth="2"/>

      {/* ── 수염 ── */}
      <line x1="10" y1="91" x2="38" y2="89" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="10" y1="98" x2="38" y2="97" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="10" y1="105" x2="38" y2="105" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="82" y1="89" x2="110" y2="91" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="82" y1="97" x2="110" y2="98" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="82" y1="105" x2="110" y2="105" stroke="#7ab0cc" strokeWidth="1.8" strokeLinecap="round"/>

      {/* ── 눈 ── */}
      <ellipse cx="45" cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="48" cy="83" r="2.8" fill="white"/>
      <ellipse cx="75" cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="78" cy="83" r="2.8" fill="white"/>

      {/* ── 고양이 코 (역삼각) ── */}
      <path d="M56 96 L60 91 L64 96 L60 100 Z" fill="#c0a0b8"/>

      {/* ── 입 ── */}
      <path d="M52 104 Q60 112 68 104" stroke="#b090a8" strokeWidth="2.5"
        strokeLinecap="round" fill="none"/>

      {/* ── 볼 (연한 파란 터치) ── */}
      <ellipse cx="30" cy="99" rx="11" ry="7" fill="#a8d8f0" opacity="0.38"/>
      <ellipse cx="90" cy="99" rx="11" ry="7" fill="#a8d8f0" opacity="0.38"/>
    </svg>
  );
}

/**
 * 우사기 — 긴 토끼 귀, 큰 눈, 약간 강렬한 표정
 * 귀를 먼저 그리고 몸통이 귀 하단을 자연스럽게 덮음
 */
export function SvgUsagi({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 120 176" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── 긴 귀 ── */}
      {/* 왼쪽 긴 귀 */}
      <ellipse cx="40" cy="30" rx="13" ry="31" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2.5"/>
      <ellipse cx="40" cy="31" rx="7"  ry="24" fill="#ffd6e3"/>
      {/* 오른쪽 긴 귀 */}
      <ellipse cx="80" cy="30" rx="13" ry="31" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2.5"/>
      <ellipse cx="80" cy="31" rx="7"  ry="24" fill="#ffd6e3"/>

      {/* ── 몸통 (귀 하단 덮음) ── */}
      <ellipse cx="60" cy="116" rx="50" ry="58" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2.5"/>

      {/* ── 팔 ── */}
      <ellipse cx="11" cy="123" rx="13" ry="8" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2"
        transform="rotate(-28 11 123)"/>
      <ellipse cx="109" cy="123" rx="13" ry="8" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2"
        transform="rotate(28 109 123)"/>

      {/* ── 발 ── */}
      <ellipse cx="40" cy="168" rx="18" ry="10" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2"/>
      <ellipse cx="80" cy="168" rx="18" ry="10" fill="#fff0f5" stroke="#ffb7c5" strokeWidth="2"/>

      {/* ── 눈 (우사기는 눈이 크고 약간 강렬) ── */}
      <ellipse cx="44" cy="104" rx="8"  ry="9"  fill="#1a0f14"/>
      <circle  cx="48" cy="100" r="3.2" fill="white"/>
      <ellipse cx="76" cy="104" rx="8"  ry="9"  fill="#1a0f14"/>
      <circle  cx="80" cy="100" r="3.2" fill="white"/>

      {/* ── 코 ── */}
      <ellipse cx="60" cy="116" rx="4.5" ry="3.2" fill="#ff9ab8"/>

      {/* ── 입 (약간 더 단호한 느낌) ── */}
      <path d="M51 126 Q60 135 69 126" stroke="#e080a0" strokeWidth="2.8"
        strokeLinecap="round" fill="none"/>

      {/* ── 볼 ── */}
      <ellipse cx="29" cy="118" rx="11" ry="7" fill="#ffb7c5" opacity="0.50"/>
      <ellipse cx="91" cy="118" rx="11" ry="7" fill="#ffb7c5" opacity="0.50"/>
    </svg>
  );
}

/**
 * 딸기 든 치이카와 — 왼팔을 들어 딸기를 쥐고 있음
 */
export function SvgChiikawaWithStrawberry({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 130 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── 귀 ── */}
      <ellipse cx="45" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="45" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>
      <ellipse cx="91" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="91" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>

      {/* ── 몸통 ── */}
      <ellipse cx="68" cy="98" rx="50" ry="58" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>

      {/* ── 왼팔 — 들어올린 자세 ── */}
      <ellipse cx="20" cy="70" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(-60 20 70)"/>

      {/* ── 딸기 ── */}
      {/* 꼭지 잎 */}
      <path d="M10 34 Q5 22 0 26 Q4 30 8 34"  fill="#78c858" stroke="#60a840" strokeWidth="1"/>
      <path d="M14 30 Q12 18 8  20 Q10 26 12 30" fill="#78c858" stroke="#60a840" strokeWidth="1"/>
      <path d="M18 34 Q22 22 26 26 Q22 30 19 34" fill="#78c858" stroke="#60a840" strokeWidth="1"/>
      {/* 몸통 */}
      <path d="M2 42 Q1 32 8 28 Q14 24 18 28 Q24 24 28 30 Q32 38 28 48 Q22 58 15 58 Q6 58 2 48 Z"
        fill="#ff6080" stroke="#e84060" strokeWidth="1.5"/>
      <path d="M4 44 Q4 34 9 30 Q12 34 10 44 Q8 52 12 56"
        fill="#ff8090" opacity="0.45"/>
      {/* 씨 */}
      <ellipse cx="10" cy="38" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.9" transform="rotate(-10 10 38)"/>
      <ellipse cx="18" cy="35" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.9" transform="rotate(5 18 35)"/>
      <ellipse cx="24" cy="42" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.9" transform="rotate(-8 24 42)"/>
      <ellipse cx="8"  cy="48" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.85" transform="rotate(10 8 48)"/>
      <ellipse cx="19" cy="48" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.85"/>
      <ellipse cx="27" cy="50" rx="1.3" ry="1.7" fill="#ffe0e8" opacity="0.85" transform="rotate(8 27 50)"/>

      {/* ── 오른팔 ── */}
      <ellipse cx="116" cy="105" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(28 116 105)"/>

      {/* ── 발 ── */}
      <ellipse cx="48" cy="150" rx="18" ry="10" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"/>
      <ellipse cx="88" cy="150" rx="18" ry="10" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"/>

      {/* ── 눈 ── */}
      <ellipse cx="53" cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="56" cy="83" r="2.8" fill="white"/>
      <ellipse cx="83" cy="86" rx="7" ry="8" fill="#1a0f14"/>
      <circle  cx="86" cy="83" r="2.8" fill="white"/>

      {/* ── 코 ── */}
      <ellipse cx="68" cy="97" rx="4.5" ry="3.2" fill="#ffaabb"/>

      {/* ── 행복한 입 ── */}
      <path d="M58 108 Q68 120 78 108" stroke="#e090a8" strokeWidth="2.8"
        strokeLinecap="round" fill="none"/>

      {/* ── 볼 ── */}
      <ellipse cx="38" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.45"/>
      <ellipse cx="98" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.45"/>
    </svg>
  );
}

/**
 * 공부하는 치이카와 — 집중 눈썹, 책 들고 있음
 */
export function SvgChiikawaStudying({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 120 156" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── 귀 ── */}
      <ellipse cx="37" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="37" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>
      <ellipse cx="83" cy="26" rx="16" ry="20" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>
      <ellipse cx="83" cy="29" rx="9"  ry="13" fill="#ffd6e3"/>

      {/* ── 몸통 ── */}
      <ellipse cx="60" cy="98" rx="50" ry="58" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2.5"/>

      {/* ── 팔 (책 들기 위해 낮게) ── */}
      <ellipse cx="11" cy="112" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(-10 11 112)"/>
      <ellipse cx="109" cy="112" rx="13" ry="8" fill="#fff5f7" stroke="#ffc5d0" strokeWidth="2"
        transform="rotate(10 109 112)"/>

      {/* ── 책 ── */}
      <rect x="22" y="118" width="76" height="46" rx="5" fill="#ffe0ec" stroke="#ffb7c5" strokeWidth="2"/>
      <rect x="22" y="118" width="38" height="46" rx="5" fill="#ffd0e4" stroke="#ffb7c5" strokeWidth="2"/>
      <line x1="60" y1="118" x2="60" y2="164" stroke="#ffb7c5" strokeWidth="2"/>
      {/* 책 내용선 */}
      <line x1="28" y1="130" x2="56" y2="130" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="28" y1="138" x2="56" y2="138" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="28" y1="146" x2="56" y2="146" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="28" y1="154" x2="50" y2="154" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="64" y1="130" x2="92" y2="130" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="64" y1="138" x2="92" y2="138" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="64" y1="146" x2="92" y2="146" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="64" y1="154" x2="86" y2="154" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round"/>

      {/* ── 집중 눈썹 ── */}
      <path d="M37 76 Q45 71 52 76" stroke="#3a2030" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M68 76 Q75 71 83 76" stroke="#3a2030" strokeWidth="2.5" strokeLinecap="round" fill="none"/>

      {/* ── 눈 (집중한 반달눈) ── */}
      <path d="M38 88 Q45 82 52 88" stroke="#1a0f14" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M68 88 Q75 82 82 88" stroke="#1a0f14" strokeWidth="3.5" strokeLinecap="round" fill="none"/>

      {/* ── 코 ── */}
      <ellipse cx="60" cy="97" rx="4.5" ry="3.2" fill="#ffaabb"/>

      {/* ── 입 (진지한 표정) ── */}
      <path d="M52 106 Q60 110 68 106" stroke="#e090a8" strokeWidth="2.5"
        strokeLinecap="round" fill="none"/>

      {/* ── 볼 ── */}
      <ellipse cx="30" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.40"/>
      <ellipse cx="90" cy="99" rx="11" ry="7" fill="#ffb7c5" opacity="0.40"/>
    </svg>
  );
}

/** 실버 별 핀 — 메탈릭 실버 5각 별 장식 */
export function SvgSilverStar({ size = 48 }: { size?: number }) {
  const id = `ss${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`rg${id}`} cx="38%" cy="32%" r="62%">
          <stop offset="0%"   stopColor="#ffffff"/>
          <stop offset="30%"  stopColor="#e8edf5"/>
          <stop offset="70%"  stopColor="#b8c4d8"/>
          <stop offset="100%" stopColor="#8898b0"/>
        </radialGradient>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#8898b0"/>
        </linearGradient>
        <filter id={`sh${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="2.5" floodColor="#8898b0" floodOpacity="0.45"/>
        </filter>
      </defs>
      <polygon
        points="40,5 48,28 74,28 53,44 61,68 40,53 19,68 27,44 6,28 32,28"
        fill={`url(#rg${id})`} stroke="#c0cce0" strokeWidth="1.5"
        filter={`url(#sh${id})`}/>
      <polygon
        points="40,10 45,24 58,24 48,33 52,47 40,39 28,47 32,33 22,24 35,24"
        fill={`url(#lg${id})`} opacity="0.4"/>
      <ellipse cx="34" cy="28" rx="5" ry="3" fill="white" opacity="0.6" transform="rotate(-20 34 28)"/>
      <circle cx="40" cy="40" r="4" fill="#d0dae8" stroke="#b0bcd0" strokeWidth="1.2"/>
      <circle cx="40" cy="40" r="2" fill="#e8edf5"/>
    </svg>
  );
}

/** 파스텔 딸기 SVG — 연한 핑크, 크고 선명한 씨 */
export function SvgPastelStrawberry({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 22 Q24 10 18 14 Q22 20 26 24" fill="#c8e8b8" stroke="#a8d898" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M40 18 Q40 6  34  8 Q36 16 38 22"  fill="#c8e8b8" stroke="#a8d898" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M50 22 Q56 10 62 14 Q58 20 54 24" fill="#c8e8b8" stroke="#a8d898" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M36 20 Q30 12 26 16 Q30 20 34 22" fill="#d8f0c8" stroke="#a8d898" strokeWidth="1"/>
      <path d="M44 20 Q50 12 54 16 Q50 20 46 22" fill="#d8f0c8" stroke="#a8d898" strokeWidth="1"/>
      <path d="M15 35 Q12 55 20 68 Q28 82 40 84 Q52 82 60 68 Q68 55 65 35 Q58 22 40 20 Q22 22 15 35 Z"
        fill="#ffcdd8" stroke="#ffaabb" strokeWidth="2"/>
      <path d="M20 38 Q18 52 24 63 Q30 74 40 76 Q32 70 28 58 Q24 46 25 36 Z"
        fill="#ffd8e4" opacity="0.6"/>
      <ellipse cx="30" cy="42" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.55" transform="rotate(-10 30 42)"/>
      <ellipse cx="42" cy="38" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.55" transform="rotate(5 42 38)"/>
      <ellipse cx="52" cy="44" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.55" transform="rotate(-8 52 44)"/>
      <ellipse cx="26" cy="56" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.5"  transform="rotate(12 26 56)"/>
      <ellipse cx="38" cy="53" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.5"  transform="rotate(-5 38 53)"/>
      <ellipse cx="52" cy="58" rx="2.2" ry="2.8" fill="#ffaabb" opacity="0.5"  transform="rotate(8 52 58)"/>
      <ellipse cx="33" cy="68" rx="2"   ry="2.5" fill="#ffaabb" opacity="0.45"/>
      <ellipse cx="48" cy="70" rx="2"   ry="2.5" fill="#ffaabb" opacity="0.45"/>
      <ellipse cx="28" cy="36" rx="5"   ry="3"   fill="white"   opacity="0.45" transform="rotate(-20 28 36)"/>
    </svg>
  );
}
