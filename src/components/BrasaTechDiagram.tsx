import React from 'react';
export type BrasaTechTabId = 'combustion' | 'nogoteo' | 'toquefrio';

interface BrasaTechDiagramProps {
  activeLayer?: BrasaTechTabId;
  variant?: 'dark' | 'light';
}

export const BrasaTechDiagram: React.FC<BrasaTechDiagramProps> = ({
  activeLayer = 'combustion',
  variant = 'dark',
}) => {
  const isDark = variant === 'dark';
  const strokeMuted = isDark ? '#57534E' : '#A8A29E';
  const textPrimary = isDark ? '#FAF8F5' : '#141413';
  const textMuted = isDark ? '#A8A29E' : '#57534E';
  const shellFill = isDark ? '#1F1E1C' : '#FFFFFF';
  const innerFill = isDark ? '#292524' : '#F3EFE9';

  const highlightCombustion = activeLayer === 'combustion';
  const highlightNoDrip = activeLayer === 'nogoteo';
  const highlightCoolTouch = activeLayer === 'toquefrio';

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl p-4 sm:p-6 ${
        isDark ? 'bg-[#1F1E1C] border border-[#2E2C29]' : 'bg-[#F3EFE9]'
      }`}
    >
      <svg
        viewBox="0 0 420 290"
        className="h-auto w-full max-w-[400px]"
        role="img"
        aria-label="Diagrama técnico de doble pared, bandeja antigoteo y ventilación forzada de Barbacoa Brasa"
      >
        {/* Top Grill Grate (32 cm) */}
        <line x1="86" y1="68" x2="334" y2="68" stroke={textPrimary} strokeWidth="5" strokeLinecap="round" />
        {[106, 130, 154, 178, 202, 226, 250, 274, 298, 314].map((x) => (
          <circle key={x} cx={x} cy="68" r="2" fill={isDark ? '#141413' : '#FAF8F5'} />
        ))}

        {/* Drip Arrows (Cero goteo) */}
        <path
          d="M142 78 C136 96, 126 112, 126 136"
          fill="none"
          stroke={highlightNoDrip ? '#C84B28' : strokeMuted}
          strokeWidth={highlightNoDrip ? '3' : '1.5'}
          strokeDasharray="4 4"
        />
        <path
          d="M278 78 C284 96, 294 112, 294 136"
          fill="none"
          stroke={highlightNoDrip ? '#C84B28' : strokeMuted}
          strokeWidth={highlightNoDrip ? '3' : '1.5'}
          strokeDasharray="4 4"
        />

        {/* Outer Cool-Touch Shell (Doble Pared) */}
        <path
          d="M78 86 L342 86 L310 218 C306 232, 286 238, 210 238 C134 238, 114 232, 110 218 Z"
          fill={shellFill}
          stroke={highlightCoolTouch ? '#15803D' : strokeMuted}
          strokeWidth={highlightCoolTouch ? '4' : '2'}
        />

        {/* Inner Stainless Drip Bowl */}
        <path
          d="M96 92 L324 92 L296 196 C293 206, 275 212, 210 212 C145 212, 127 206, 124 196 Z"
          fill={innerFill}
          stroke={highlightNoDrip ? '#C84B28' : strokeMuted}
          strokeWidth={highlightNoDrip ? '3' : '1.5'}
        />

        {/* Closed Charcoal Basket + Shield Cap */}
        <path
          d="M178 108 L242 108 L234 156 L186 156 Z"
          fill="#292524"
          stroke={highlightCombustion || highlightNoDrip ? '#C84B28' : '#78716C'}
          strokeWidth="2"
        />
        {/* Heat/Drip Shield Cap over charcoal */}
        <path
          d="M168 102 Q210 88 252 102 Z"
          fill={highlightNoDrip ? '#C84B28' : '#78716C'}
        />
        {/* Glowing Charcoal Embers */}
        <circle cx="198" cy="132" r="6" fill="#C84B28" />
        <circle cx="212" cy="126" r="7" fill="#D97706" />
        <circle cx="223" cy="135" r="5.5" fill="#C84B28" />

        {/* Forced Air Fan Unit at Bottom */}
        <rect
          x="182"
          y="174"
          width="56"
          height="28"
          rx="6"
          fill={highlightCombustion ? '#C84B28' : '#44403C'}
        />
        <text
          x="210"
          y="192"
          textAnchor="middle"
          fill="#FAF8F5"
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          TURBO FAN
        </text>

        {/* Airflow Arrows */}
        <path
          d="M210 258 L210 206"
          stroke={highlightCombustion ? '#C84B28' : strokeMuted}
          strokeWidth={highlightCombustion ? '3.5' : '2'}
          strokeLinecap="round"
        />
        <path
          d="M202 214 L210 203 L218 214"
          fill="none"
          stroke={highlightCombustion ? '#C84B28' : strokeMuted}
          strokeWidth={highlightCombustion ? '3' : '2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M196 172 L196 158 M224 172 L224 158"
          stroke={highlightCombustion ? '#D97706' : strokeMuted}
          strokeWidth={highlightCombustion ? '2.5' : '1.5'}
          strokeLinecap="round"
        />

        {/* Labels */}
        <text
          x="210"
          y="38"
          textAnchor="middle"
          fill={textPrimary}
          fontSize="11"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Parrilla inox 32 cm (apta lavavajillas)
        </text>
        <line x1="210" y1="45" x2="210" y2="63" stroke={strokeMuted} strokeWidth="1" />

        <text
          x="64"
          y="148"
          textAnchor="end"
          fill={highlightCoolTouch ? '#22C55E' : textMuted}
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Doble pared
        </text>
        <text
          x="64"
          y="161"
          textAnchor="end"
          fill={highlightCoolTouch ? '#22C55E' : textMuted}
          fontSize="9"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          toque frío
        </text>
        <line
          x1="68"
          y1="150"
          x2="92"
          y2="150"
          stroke={highlightCoolTouch ? '#22C55E' : strokeMuted}
          strokeWidth="1.2"
        />

        <text
          x="356"
          y="144"
          textAnchor="start"
          fill={highlightNoDrip ? '#C84B28' : textMuted}
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Bandeja
        </text>
        <text
          x="356"
          y="157"
          textAnchor="start"
          fill={highlightNoDrip ? '#C84B28' : textMuted}
          fontSize="9"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          sin goteo
        </text>
        <line
          x1="312"
          y1="146"
          x2="352"
          y2="146"
          stroke={highlightNoDrip ? '#C84B28' : strokeMuted}
          strokeWidth="1.2"
        />

        <text
          x="210"
          y="274"
          textAnchor="middle"
          fill={highlightCombustion ? '#FAF8F5' : textMuted}
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Flujo de aire regulable (4 pilas AA o USB)
        </text>
      </svg>
    </div>
  );
};
