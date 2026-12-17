import type { ProjectVisualType } from '../data/portfolioData';

interface ProjectArtworkProps {
  visualType: ProjectVisualType;
  className?: string;
}

export function ProjectArtwork({ visualType, className = '' }: ProjectArtworkProps) {
  switch (visualType) {
    case 'elipse':
      return <ElipseArtwork className={className} />;
    case 'llamagpt':
      return <LlamaGptArtwork className={className} />;
    case 'teaching-ai':
      return <TeachingAiArtwork className={className} />;
    case 'churn-ml':
      return <ChurnMlArtwork className={className} />;
  }
}

function ElipseArtwork({ className }: { className: string }) {
  const clusterPoints = [
    { x: 118, y: 126, r: 3.2, c: '#CCFF00' },
    { x: 152, y: 98, r: 2.4, c: '#38BDF8' },
    { x: 178, y: 146, r: 3.8, c: '#CCFF00' },
    { x: 215, y: 114, r: 2.5, c: '#38BDF8' },
    { x: 138, y: 186, r: 2.8, c: '#F4F4F5' },
    { x: 232, y: 172, r: 4.2, c: '#CCFF00' },
    { x: 282, y: 132, r: 3.0, c: '#38BDF8' },
    { x: 266, y: 214, r: 2.6, c: '#CCFF00' },
    { x: 192, y: 224, r: 2.3, c: '#38BDF8' },
    { x: 96, y: 212, r: 2.2, c: '#F4F4F5' },
    { x: 312, y: 182, r: 3.5, c: '#CCFF00' },
    { x: 162, y: 66, r: 2.1, c: '#F4F4F5' },
  ];

  return (
    <svg
      viewBox="0 0 640 360"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="ELIPSE legal vector embedding retrieval visualization"
    >
      <defs>
        <radialGradient id="elipseGlow" cx="38%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
        <pattern id="elipseGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="#0B0B0E" />
      <rect width="640" height="360" fill="url(#elipseGrid)" />
      <rect width="640" height="360" fill="url(#elipseGlow)" />

      {/* Semantic vector space rings */}
      <g stroke="rgba(204,255,0,0.16)" fill="none" strokeDasharray="4 6">
        <circle cx="210" cy="166" r="56" />
        <circle cx="210" cy="166" r="102" stroke="rgba(56,189,248,0.15)" />
        <circle cx="210" cy="166" r="146" stroke="rgba(255,255,255,0.07)" />
      </g>

      {/* Cosine retrieval beams converging to ChromaDB anchor */}
      <g strokeWidth="1.2">
        <line x1="118" y1="126" x2="232" y2="172" stroke="rgba(204,255,0,0.45)" />
        <line x1="178" y1="146" x2="232" y2="172" stroke="rgba(204,255,0,0.75)" />
        <line x1="215" y1="114" x2="232" y2="172" stroke="rgba(56,189,248,0.55)" />
        <line x1="282" y1="132" x2="232" y2="172" stroke="rgba(56,189,248,0.55)" />
        <line x1="266" y1="214" x2="232" y2="172" stroke="rgba(204,255,0,0.45)" />
        <line x1="312" y1="182" x2="232" y2="172" stroke="rgba(204,255,0,0.65)" />
        <line x1="138" y1="186" x2="178" y2="146" stroke="rgba(255,255,255,0.18)" />
        <line x1="152" y1="98" x2="215" y2="114" stroke="rgba(56,189,248,0.3)" />
        {/* Retrieval bridge into legal draft generator */}
        <path
          d="M 232 172 C 315 172, 335 128, 396 128"
          fill="none"
          stroke="#CCFF00"
          strokeWidth="1.6"
        />
        <path
          d="M 312 182 C 350 182, 355 212, 396 212"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </g>

      {/* Embedding nodes */}
      {clusterPoints.map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.x} cy={pt.y} r={pt.r * 2.4} fill={pt.c} opacity="0.14" />
          <circle cx={pt.x} cy={pt.y} r={pt.r} fill={pt.c} />
        </g>
      ))}

      {/* Query focal crosshair */}
      <g transform="translate(232, 172)">
        <circle r="11" fill="none" stroke="#CCFF00" strokeWidth="1.4" />
        <line x1="-17" y1="0" x2="-7" y2="0" stroke="#CCFF00" strokeWidth="1.2" />
        <line x1="7" y1="0" x2="17" y2="0" stroke="#CCFF00" strokeWidth="1.2" />
        <line x1="0" y1="-17" x2="0" y2="-7" stroke="#CCFF00" strokeWidth="1.2" />
        <line x1="0" y1="7" x2="0" y2="17" stroke="#CCFF00" strokeWidth="1.2" />
      </g>

      {/* Right panel: Legal Draft + Case Law Citation Synthesis */}
      <g transform="translate(396, 66)">
        <rect
          width="206"
          height="226"
          rx="4"
          fill="#121215"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <rect width="206" height="28" rx="4" fill="rgba(204,255,0,0.08)" />
        <circle cx="14" cy="14" r="3" fill="#CCFF00" />
        <text
          x="26"
          y="18"
          fill="#CCFF00"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="1.2"
        >
          ELIPSE // DOCX DRAFT
        </text>

        {/* Retrieved Precedent card */}
        <rect
          x="14"
          y="42"
          width="178"
          height="56"
          rx="3"
          fill="#09090B"
          stroke="rgba(56,189,248,0.35)"
        />
        <text
          x="22"
          y="58"
          fill="#38BDF8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
        >
          SC JUDGMENT #24522 • COS 0.94
        </text>
        <rect x="22" y="67" width="144" height="5" rx="2" fill="rgba(244,244,245,0.38)" />
        <rect x="22" y="78" width="118" height="5" rx="2" fill="rgba(244,244,245,0.2)" />

        {/* Structured sections */}
        <text
          x="14"
          y="118"
          fill="rgba(244,244,245,0.55)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1"
        >
          FACTS // ISSUES // JURISDICTION
        </text>
        <rect x="14" y="128" width="178" height="6" rx="2" fill="rgba(204,255,0,0.45)" />
        <rect x="14" y="142" width="160" height="5" rx="2" fill="rgba(244,244,245,0.22)" />
        <rect x="14" y="154" width="170" height="5" rx="2" fill="rgba(244,244,245,0.16)" />
        <rect x="14" y="166" width="132" height="5" rx="2" fill="rgba(244,244,245,0.16)" />

        {/* Bottom badge */}
        <rect
          x="14"
          y="188"
          width="178"
          height="24"
          rx="3"
          fill="rgba(204,255,0,0.1)"
          stroke="rgba(204,255,0,0.3)"
        />
        <text
          x="24"
          y="203"
          fill="#CCFF00"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
        >
          300,000+ VECTORS • LLAMA 3
        </text>
      </g>

      {/* HUD labels */}
      <text
        x="24"
        y="34"
        fill="rgba(244,244,245,0.55)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.6"
      >
        CHROMADB // SEMANTIC LEGAL SPACE
      </text>
      <text
        x="24"
        y="334"
        fill="#38BDF8"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        letterSpacing="1.4"
      >
        CORPUS: 24,522 INDIAN SUPREME COURT PDFs
      </text>
    </svg>
  );
}

function LlamaGptArtwork({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="Llama GPT privacy-first local AI desktop architecture visualization"
    >
      <defs>
        <radialGradient id="llamaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#CCFF00" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
        <pattern id="llamaGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="rgba(255,255,255,0.1)" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="#0B0B0E" />
      <rect width="640" height="360" fill="url(#llamaGrid)" />
      <rect width="640" height="360" fill="url(#llamaGlow)" />

      {/* Air-gapped perimeter shield */}
      <g transform="translate(320, 182)">
        <circle
          r="138"
          fill="none"
          stroke="rgba(56,189,248,0.22)"
          strokeWidth="1.2"
          strokeDasharray="10 6"
        />
        <circle r="112" fill="none" stroke="rgba(204,255,0,0.25)" strokeWidth="1" />
        <circle r="84" fill="rgba(18,18,21,0.85)" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
      </g>

      {/* Native pywebview desktop frame center */}
      <g transform="translate(186, 86)">
        <rect
          width="268"
          height="190"
          rx="6"
          fill="#121215"
          stroke="rgba(56,189,248,0.5)"
          strokeWidth="1.4"
        />
        <rect width="268" height="28" rx="6" fill="#18181D" />
        <circle cx="16" cy="14" r="3.5" fill="#CCFF00" />
        <circle cx="28" cy="14" r="3.5" fill="#38BDF8" />
        <circle cx="40" cy="14" r="3.5" fill="rgba(255,255,255,0.25)" />
        <text
          x="60"
          y="18"
          fill="#F4F4F5"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.2"
        >
          LLAMA GPT // PYWEBVIEW
        </text>

        {/* Prompt + streaming token matrix */}
        <rect
          x="16"
          y="42"
          width="236"
          height="32"
          rx="3"
          fill="#09090B"
          stroke="rgba(255,255,255,0.08)"
        />
        <text x="26" y="61" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="9">
          POST 127.0.0.1:8000/v1/infer
        </text>

        {/* Attention weight blocks */}
        <g transform="translate(16, 86)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((col) =>
            [0, 1, 2].map((row) => {
              const active = (col + row) % 3 === 0;
              return (
                <rect
                  key={`${col}-${row}`}
                  x={col * 30}
                  y={row * 16}
                  width="24"
                  height="10"
                  rx="1.5"
                  fill={
                    active
                      ? col % 2 === 0
                        ? 'rgba(56,189,248,0.62)'
                        : 'rgba(204,255,0,0.68)'
                      : 'rgba(255,255,255,0.09)'
                  }
                />
              );
            }),
          )}
        </g>

        {/* Local status strip */}
        <rect
          x="16"
          y="148"
          width="236"
          height="26"
          rx="3"
          fill="rgba(56,189,248,0.1)"
          stroke="rgba(56,189,248,0.35)"
        />
        <text x="26" y="164" fill="#CCFF00" fontFamily="JetBrains Mono, monospace" fontSize="9">
          ● OLLAMA • LLAMA 3.2 • 100% OFFLINE
        </text>
      </g>

      {/* Left & Right sidebus endpoints */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="9">
        <rect
          x="26"
          y="148"
          width="112"
          height="64"
          rx="4"
          fill="#121215"
          stroke="rgba(255,255,255,0.12)"
        />
        <text x="38" y="172" fill="#38BDF8">
          FASTAPI BUS
        </text>
        <text x="38" y="192" fill="rgba(244,244,245,0.55)">
          REST BRIDGE
        </text>
        <line x1="138" y1="180" x2="186" y2="180" stroke="#38BDF8" strokeWidth="1.5" />

        <rect
          x="502"
          y="148"
          width="112"
          height="64"
          rx="4"
          fill="#121215"
          stroke="rgba(204,255,0,0.3)"
        />
        <text x="514" y="172" fill="#CCFF00">
          AIR-GAPPED
        </text>
        <text x="514" y="192" fill="rgba(244,244,245,0.55)">
          0 EXTERNAL API
        </text>
        <line x1="454" y1="180" x2="502" y2="180" stroke="#CCFF00" strokeWidth="1.5" />
      </g>

      <text
        x="24"
        y="34"
        fill="rgba(244,244,245,0.55)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.6"
      >
        LOCALHOST ENCLAVE // ON-DEVICE INFERENCE
      </text>
      <text
        x="24"
        y="334"
        fill="#CCFF00"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        letterSpacing="1.4"
      >
        PRIVACY GUARANTEE: ZERO CLOUD LATENCY OR DATA LEAKS
      </text>
    </svg>
  );
}

function TeachingAiArtwork({ className }: { className: string }) {
  const waveHeights = [
    18, 34, 52, 28, 66, 44, 24, 72, 88, 56, 32, 60, 82, 40, 22, 48, 76, 92, 62, 30, 44, 68, 54,
    26, 78, 64, 38, 50, 84, 46, 28, 36, 58, 42, 20, 32,
  ];

  return (
    <svg
      viewBox="0 0 640 360"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="Multimodal video Whisper audio chunking and CLI RAG visualization"
    >
      <defs>
        <linearGradient id="waveLime" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
        </linearGradient>
        <pattern id="audioGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="#0B0B0E" />
      <rect width="640" height="360" fill="url(#audioGrid)" />

      {/* Whisper Audio Spectrogram Panel */}
      <g transform="translate(30, 56)">
        <rect
          width="580"
          height="132"
          rx="4"
          fill="#121215"
          stroke="rgba(255,255,255,0.1)"
        />
        <text
          x="16"
          y="22"
          fill="#38BDF8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.2"
        >
          WHISPER ASR // AUDIO EXTRACTION &amp; SEMANTIC CHUNKS
        </text>

        {/* Highlighted semantic chunk brackets */}
        <rect
          x="118"
          y="34"
          width="126"
          height="82"
          rx="3"
          fill="rgba(204,255,0,0.07)"
          stroke="rgba(204,255,0,0.45)"
          strokeDasharray="4 3"
        />
        <rect
          x="336"
          y="34"
          width="136"
          height="82"
          rx="3"
          fill="rgba(56,189,248,0.08)"
          stroke="rgba(56,189,248,0.45)"
          strokeDasharray="4 3"
        />

        {/* Audio bars */}
        {waveHeights.map((h, i) => {
          const x = 22 + i * 15;
          const highlighted = (i >= 7 && i <= 14) || (i >= 21 && i <= 29);
          return (
            <rect
              key={i}
              x={x}
              y={76 - h / 2}
              width="7"
              height={h}
              rx="2"
              fill={highlighted ? 'url(#waveLime)' : 'rgba(244,244,245,0.22)'}
            />
          );
        })}

        <text x="126" y="126" fill="#CCFF00" fontFamily="JetBrains Mono, monospace" fontSize="8">
          CHUNK_02 [04:12–06:45]
        </text>
        <text x="344" y="126" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="8">
          CHUNK_05 [14:08–17:20]
        </text>
      </g>

      {/* Connector lines into CLI terminal */}
      <path d="M 210 188 L 210 218" stroke="#CCFF00" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M 430 188 L 430 218" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Terminal CLI Q&A window */}
      <g transform="translate(30, 218)">
        <rect
          width="580"
          height="96"
          rx="4"
          fill="#09090B"
          stroke="rgba(204,255,0,0.35)"
        />
        <text x="16" y="24" fill="#CCFF00" fontFamily="JetBrains Mono, monospace" fontSize="10">
          $ video-rag ask &quot;Summarize gradient descent convergence from lecture 04&quot;
        </text>
        <text
          x="16"
          y="48"
          fill="#38BDF8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
        >
          &gt; Retrieved CHUNK_02 &amp; CHUNK_05 (Whisper transcript vectors)
        </text>
        <text
          x="16"
          y="72"
          fill="rgba(244,244,245,0.82)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
        >
          &gt; Llama 3.2: Learning rate schedules prevent oscillation near local minima...
        </text>
      </g>

      <text
        x="30"
        y="34"
        fill="rgba(244,244,245,0.55)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.6"
      >
        MULTIMODAL AUDIO RAG // COMMAND-LINE TUTOR
      </text>
      <text
        x="30"
        y="338"
        fill="#CCFF00"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        letterSpacing="1.4"
      >
        PIPELINE: VIDEO → WHISPER TRANSCRIPTION → LLAMA 3.2 Q&amp;A
      </text>
    </svg>
  );
}

function ChurnMlArtwork({ className }: { className: string }) {
  const retainedDots = [
    [94, 246], [116, 226], [134, 258], [156, 214], [174, 242], [198, 228],
    [122, 198], [164, 188], [214, 250], [238, 232], [148, 266], [186, 206],
  ];
  const churnDots = [
    [258, 126], [282, 108], [306, 136], [272, 154], [326, 118], [344, 146],
    [296, 92], [358, 104], [244, 106], [318, 162], [336, 86], [286, 134],
  ];

  const features = [
    { label: 'CONTRACT_MTM', pct: 88, color: '#CCFF00' },
    { label: 'TENURE_MONTHS', pct: 74, color: '#38BDF8' },
    { label: 'MONTHLY_CHG', pct: 64, color: '#CCFF00' },
    { label: 'TECH_SUPPORT', pct: 52, color: '#38BDF8' },
  ];

  return (
    <svg
      viewBox="0 0 640 360"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="Telecom customer churn classification decision boundary and EDA chart"
    >
      <defs>
        <radialGradient id="churnGlow" cx="35%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#CCFF00" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
        <pattern id="churnGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="#0B0B0E" />
      <rect width="640" height="360" fill="url(#churnGrid)" />
      <rect width="640" height="360" fill="url(#churnGlow)" />

      {/* Left Scatter & Decision Boundary Plot */}
      <g>
        <rect
          x="32"
          y="58"
          width="360"
          height="242"
          rx="4"
          fill="#121215"
          stroke="rgba(255,255,255,0.1)"
        />
        {/* Axes */}
        <line x1="62" y1="274" x2="372" y2="274" stroke="rgba(255,255,255,0.22)" />
        <line x1="62" y1="80" x2="62" y2="274" stroke="rgba(255,255,255,0.22)" />

        {/* Decision boundary curve */}
        <path
          d="M 74 266 C 145 220, 210 170, 366 132"
          fill="none"
          stroke="#F4F4F5"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />
        <path
          d="M 74 266 C 145 220, 210 170, 366 132 L 366 80 L 74 80 Z"
          fill="rgba(204,255,0,0.05)"
        />

        {/* Retained cluster */}
        {retainedDots.map(([x, y], i) => (
          <g key={`r-${i}`}>
            <circle cx={x} cy={y} r="7" fill="#38BDF8" opacity="0.16" />
            <circle cx={x} cy={y} r="3.4" fill="#38BDF8" />
          </g>
        ))}

        {/* Churn risk cluster */}
        {churnDots.map(([x, y], i) => (
          <g key={`c-${i}`}>
            <circle cx={x} cy={y} r="8" fill="#CCFF00" opacity="0.18" />
            <circle cx={x} cy={y} r="3.6" fill="#CCFF00" />
          </g>
        ))}

        <text x="74" y="96" fill="#CCFF00" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          AT-RISK CHURN ZONE
        </text>
        <text x="250" y="262" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          RETAINED COHORT
        </text>
      </g>

      {/* Right Feature Importance Telemetry Panel */}
      <g transform="translate(410, 58)">
        <rect
          width="198"
          height="242"
          rx="4"
          fill="#121215"
          stroke="rgba(255,255,255,0.1)"
        />
        <text
          x="14"
          y="24"
          fill="#38BDF8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.2"
        >
          FEATURE DRIVERS // EDA
        </text>

        {features.map((feat, idx) => {
          const y = 52 + idx * 44;
          return (
            <g key={feat.label} transform={`translate(14, ${y})`}>
              <text
                x="0"
                y="0"
                fill="rgba(244,244,245,0.72)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
              >
                {feat.label}
              </text>
              <text
                x="170"
                y="0"
                textAnchor="end"
                fill={feat.color}
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
              >
                0.{feat.pct}
              </text>
              <rect x="0" y="8" width="170" height="7" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect
                x="0"
                y="8"
                width={(170 * feat.pct) / 100}
                height="7"
                rx="2"
                fill={feat.color}
              />
            </g>
          );
        })}

        <rect
          x="14"
          y="206"
          width="170"
          height="22"
          rx="2"
          fill="rgba(56,189,248,0.1)"
          stroke="rgba(56,189,248,0.3)"
        />
        <text x="24" y="220" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          SCIKIT-LEARN • IBM CHURN
        </text>
      </g>

      <text
        x="32"
        y="34"
        fill="rgba(244,244,245,0.55)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.6"
      >
        CLASSIFICATION SPACE // FEATURE ENGINEERING
      </text>
      <text
        x="32"
        y="334"
        fill="#38BDF8"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        letterSpacing="1.4"
      >
        IBM TELECOM DATASET • EDA + SUPERVISED BENCHMARKING
      </text>
    </svg>
  );
}
