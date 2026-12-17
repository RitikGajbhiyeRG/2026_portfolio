import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  type: ProjectItem['artworkType'];
}

export function ProjectArtwork({ type }: ProjectArtworkProps) {
  switch (type) {
    case 'elipse':
      return (
        <svg
          viewBox="0 0 640 300"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          role="img"
          aria-label="ELIPSE RAG legal vector-space and document drafting diagram"
        >
          <defs>
            <pattern id="elipse-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,17,17,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="300" fill="#FAF8F2" />
          <rect width="640" height="300" fill="url(#elipse-grid)" />

          {/* Left: Supreme Court PDF Corpus Stack */}
          <g transform="translate(24, 46)">
            <rect x="12" y="12" width="128" height="196" fill="#111111" />
            <rect x="6" y="6" width="128" height="196" fill="#EFECE2" stroke="#111111" strokeWidth="2" />
            <rect x="0" y="0" width="128" height="196" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="12" y="12" width="74" height="18" fill="#CCFF00" stroke="#111111" strokeWidth="1.5" />
            <text x="18" y="24" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
              SC CORPUS
            </text>
            <text x="12" y="54" fill="#111111" fontFamily="Space Grotesk, sans-serif" fontSize="22" fontWeight="700">
              24,522
            </text>
            <text x="12" y="70" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              JUDGMENT PDFs
            </text>
            <line x1="12" y1="84" x2="116" y2="84" stroke="#111111" strokeWidth="1.5" />
            <rect x="12" y="96" width="104" height="6" fill="#E4E1D6" />
            <rect x="12" y="110" width="84" height="6" fill="#E4E1D6" />
            <rect x="12" y="124" width="96" height="6" fill="#38BDF8" />
            <rect x="12" y="138" width="74" height="6" fill="#E4E1D6" />
            <rect x="12" y="160" width="104" height="22" fill="#FEF08A" stroke="#111111" strokeWidth="1.5" />
            <text x="20" y="174" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              CHUNK → EMBED
            </text>
          </g>

          {/* Center: 300K+ Vector Space Semantic Graph */}
          <g transform="translate(196, 28)">
            <rect x="6" y="6" width="244" height="244" fill="#111111" />
            <rect x="0" y="0" width="244" height="244" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="0" y="0" width="244" height="30" fill="#38BDF8" stroke="#111111" strokeWidth="2" />
            <text x="12" y="19" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              CHROMADB // 300K+ VECTORS
            </text>
            {/* Vector Edges */}
            <g stroke="#111111" strokeWidth="1.5" opacity="0.45">
              <line x1="52" y1="90" x2="122" y2="126" />
              <line x1="122" y1="126" x2="196" y2="80" />
              <line x1="122" y1="126" x2="188" y2="178" />
              <line x1="122" y1="126" x2="64" y2="180" />
              <line x1="52" y1="90" x2="132" y2="62" />
              <line x1="132" y1="62" x2="196" y2="80" />
              <line x1="64" y1="180" x2="136" y2="206" />
              <line x1="188" y1="178" x2="136" y2="206" />
            </g>
            {/* Cosine Top-K Highlight Triangle */}
            <polygon
              points="122,126 196,80 188,178"
              fill="#CCFF00"
              fillOpacity="0.55"
              stroke="#111111"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            {/* Vector Nodes */}
            <circle cx="52" cy="90" r="6" fill="#38BDF8" stroke="#111111" strokeWidth="2" />
            <circle cx="132" cy="62" r="5" fill="#FEF08A" stroke="#111111" strokeWidth="2" />
            <circle cx="196" cy="80" r="7" fill="#CCFF00" stroke="#111111" strokeWidth="2" />
            <circle cx="188" cy="178" r="7" fill="#CCFF00" stroke="#111111" strokeWidth="2" />
            <circle cx="64" cy="180" r="6" fill="#FF5C35" stroke="#111111" strokeWidth="2" />
            <circle cx="136" cy="206" r="5" fill="#38BDF8" stroke="#111111" strokeWidth="2" />
            <rect x="114" y="118" width="16" height="16" fill="#111111" stroke="#CCFF00" strokeWidth="2" />
            <text x="12" y="232" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              COSINE TOP-K • SENTENCE TRANSFORMERS
            </text>
          </g>

          {/* Flow Connectors */}
          <path d="M 164 148 L 196 148" stroke="#111111" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M 446 148 L 474 148" stroke="#111111" strokeWidth="2.5" strokeDasharray="5 3" />

          {/* Right: Llama 3 + python-docx Output */}
          <g transform="translate(474, 46)">
            <rect x="6" y="6" width="140" height="196" fill="#111111" />
            <rect x="0" y="0" width="140" height="196" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="0" y="0" width="140" height="30" fill="#CCFF00" stroke="#111111" strokeWidth="2" />
            <text x="10" y="19" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              OLLAMA // LLAMA 3
            </text>
            <rect x="12" y="42" width="116" height="58" fill="#F7F5EE" stroke="#111111" strokeWidth="1.5" />
            <text x="18" y="59" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
              GROUNDED BRIEF
            </text>
            <rect x="18" y="68" width="96" height="6" fill="#111111" />
            <rect x="18" y="78" width="76" height="5" fill="#4A4A54" opacity="0.55" />
            <rect x="18" y="88" width="84" height="5" fill="#4A4A54" opacity="0.35" />

            <rect x="12" y="112" width="116" height="72" fill="#E0F2FE" stroke="#111111" strokeWidth="2" />
            <text x="18" y="131" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
              PYTHON-DOCX
            </text>
            <text x="18" y="151" fill="#111111" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              Legal_Draft.docx
            </text>
            <text x="18" y="170" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
              FACTS • ISSUES • COURT
            </text>
          </g>
        </svg>
      );

    case 'llamagpt':
      return (
        <svg
          viewBox="0 0 640 300"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          role="img"
          aria-label="Llama GPT local offline inference desktop architecture diagram"
        >
          <defs>
            <pattern id="llama-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="rgba(17,17,17,0.16)" />
            </pattern>
          </defs>
          <rect width="640" height="300" fill="#FAF8F2" />
          <rect width="640" height="300" fill="url(#llama-grid)" />

          {/* Air-Gapped Perimeter Frame */}
          <rect
            x="20"
            y="22"
            width="600"
            height="258"
            fill="#FFFFFF"
            fillOpacity="0.65"
            stroke="#111111"
            strokeWidth="2"
            strokeDasharray="7 5"
          />
          <rect x="34" y="10" width="228" height="22" fill="#38BDF8" stroke="#111111" strokeWidth="2" />
          <text x="44" y="25" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="800">
            AIR-GAPPED LOCALHOST BOUNDARY
          </text>

          {/* Left: pywebview Desktop Window */}
          <g transform="translate(40, 52)">
            <rect x="6" y="6" width="214" height="196" fill="#111111" />
            <rect x="0" y="0" width="214" height="196" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            {/* Window Titlebar */}
            <rect x="0" y="0" width="214" height="28" fill="#FEF08A" stroke="#111111" strokeWidth="2" />
            <rect x="10" y="9" width="9" height="9" fill="#FF5C35" stroke="#111111" strokeWidth="1.5" />
            <rect x="24" y="9" width="9" height="9" fill="#CCFF00" stroke="#111111" strokeWidth="1.5" />
            <rect x="38" y="9" width="9" height="9" fill="#38BDF8" stroke="#111111" strokeWidth="1.5" />
            <text x="58" y="18" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
              PYWEBVIEW // DESKTOP
            </text>

            {/* Chat Bubbles */}
            <rect x="14" y="42" width="136" height="30" fill="#F7F5EE" stroke="#111111" strokeWidth="1.5" />
            <rect x="22" y="51" width="96" height="5" fill="#111111" />
            <rect x="22" y="61" width="68" height="4" fill="#4A4A54" opacity="0.6" />

            <rect x="46" y="84" width="154" height="56" fill="#E0F2FE" stroke="#111111" strokeWidth="2" />
            <text x="56" y="101" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              LLAMA 3.2 (LOCAL)
            </text>
            <rect x="56" y="109" width="128" height="5" fill="#111111" />
            <rect x="56" y="119" width="110" height="5" fill="#4A4A54" opacity="0.7" />
            <rect x="56" y="129" width="82" height="4" fill="#4A4A54" opacity="0.45" />

            <rect x="14" y="154" width="186" height="28" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <text x="24" y="172" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              &gt; prompt local model_
            </text>
          </g>

          {/* Middle: FastAPI Bridge */}
          <g transform="translate(290, 84)">
            <rect x="5" y="5" width="114" height="132" fill="#111111" />
            <rect x="0" y="0" width="114" height="132" fill="#CCFF00" stroke="#111111" strokeWidth="2.5" />
            <text x="14" y="24" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="800">
              FASTAPI
            </text>
            <text x="14" y="40" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              127.0.0.1:8000
            </text>
            <rect x="12" y="54" width="90" height="24" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <text x="20" y="70" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              POST /chat
            </text>
            <rect x="12" y="88" width="90" height="28" fill="#111111" />
            <text x="18" y="105" fill="#CCFF00" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              0 CLOUD CALLS
            </text>
          </g>

          <path d="M 260 150 L 290 150" stroke="#111111" strokeWidth="3" />
          <path d="M 410 150 L 436 150" stroke="#111111" strokeWidth="3" />

          {/* Right: Ollama Weights & Telemetry */}
          <g transform="translate(436, 52)">
            <rect x="6" y="6" width="162" height="196" fill="#111111" />
            <rect x="0" y="0" width="162" height="196" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <text x="14" y="24" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              OLLAMA RUNTIME
            </text>
            <text x="14" y="46" fill="#111111" fontFamily="Space Grotesk, sans-serif" fontSize="22" fontWeight="700">
              Llama 3.2
            </text>
            <text x="14" y="61" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              ON-DEVICE WEIGHTS
            </text>

            {/* Compute Utilization Bars */}
            {[
              { y: 82, label: 'PRIVACY', w: 134, color: '#CCFF00' },
              { y: 114, label: 'OFFLINE', w: 134, color: '#38BDF8' },
              { y: 146, label: 'API COST', w: 14, color: '#FF5C35' },
            ].map((bar) => (
              <g key={bar.label}>
                <text x="14" y={bar.y} fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
                  {bar.label}
                </text>
                <rect x="14" y={bar.y + 5} width="134" height="12" fill="#F7F5EE" stroke="#111111" strokeWidth="1.5" />
                <rect x="14" y={bar.y + 5} width={bar.w} height="12" fill={bar.color} stroke="#111111" strokeWidth="1.5" />
              </g>
            ))}

            <rect x="14" y="170" width="134" height="18" fill="#ECFCB2" stroke="#111111" strokeWidth="1.5" />
            <text x="24" y="182" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              STATUS: 100% LOCAL
            </text>
          </g>
        </svg>
      );

    case 'teaching-ai':
      return (
        <svg
          viewBox="0 0 640 300"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          role="img"
          aria-label="AI-Assisted Teaching Assistant Whisper waveform and CLI RAG diagram"
        >
          <defs>
            <pattern id="teach-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,17,17,0.07)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="300" fill="#FAF8F2" />
          <rect width="640" height="300" fill="url(#teach-grid)" />

          {/* Top Band: Whisper Audio Waveform Extraction */}
          <g transform="translate(26, 22)">
            <rect x="5" y="5" width="584" height="108" fill="#111111" />
            <rect x="0" y="0" width="584" height="108" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="12" y="10" width="154" height="20" fill="#FF5C35" stroke="#111111" strokeWidth="1.5" />
            <text x="20" y="23" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              WHISPER ASR WAVEFORM
            </text>
            <text x="424" y="23" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
              LECTURE_04.MP4 → CHUNKS
            </text>

            {/* Active Semantic Chunk Selection Bracket */}
            <rect
              x="164"
              y="36"
              width="194"
              height="64"
              fill="#CCFF00"
              fillOpacity="0.45"
              stroke="#111111"
              strokeWidth="2"
              strokeDasharray="5 3"
            />

            {/* Stylized Audio Bars */}
            {[
              20, 38, 52, 26, 58, 46, 28, 54, 62, 34, 24, 52, 60, 42, 30, 56, 48, 22, 58, 44,
              32, 60, 50, 26, 40, 56, 34, 48, 58, 28, 36, 52, 44, 24, 54, 38,
            ].map((h, i) => {
              const x = 18 + i * 15.2;
              const y = 70 - h * 0.44;
              const isHighlighted = i >= 10 && i <= 21;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="8"
                  height={h * 0.88}
                  fill={isHighlighted ? '#111111' : i % 3 === 0 ? '#FF5C35' : '#38BDF8'}
                  stroke="#111111"
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* Bottom Split: Chunk Tokens + CLI Output Card */}
          <g transform="translate(26, 148)">
            {/* Semantic Chunks */}
            <rect x="5" y="5" width="206" height="126" fill="#111111" />
            <rect x="0" y="0" width="206" height="126" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <text x="12" y="22" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              SEMANTIC CHUNKS
            </text>
            {[
              { y: 34, id: '[04:12]', bar: 112, active: false },
              { y: 64, id: '[11:40]', bar: 120, active: true },
              { y: 94, id: '[18:05]', bar: 100, active: false },
            ].map((chunk) => (
              <g key={chunk.id}>
                <rect
                  x="12"
                  y={chunk.y}
                  width="182"
                  height="22"
                  fill={chunk.active ? '#CCFF00' : '#F7F5EE'}
                  stroke="#111111"
                  strokeWidth="1.5"
                />
                <text
                  x="18"
                  y={chunk.y + 14}
                  fill="#111111"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fontWeight="800"
                >
                  {chunk.id}
                </text>
                <rect
                  x="68"
                  y={chunk.y + 8}
                  width={chunk.bar - 10}
                  height="6"
                  fill={chunk.active ? '#111111' : '#A1A1AA'}
                />
              </g>
            ))}

            {/* Light Neo-Brutalist CLI Window */}
            <g transform="translate(226, 0)">
              <rect x="6" y="6" width="358" height="126" fill="#FF5C35" stroke="#111111" strokeWidth="2" />
              <rect x="0" y="0" width="358" height="126" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
              <rect x="0" y="0" width="358" height="26" fill="#FEF08A" stroke="#111111" strokeWidth="2" />
              <text x="12" y="17" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
                TERMINAL // VIDEO-RAG-CLI (LLAMA 3.2)
              </text>
              <text x="14" y="48" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="800">
                $ ask &quot;Explain backpropagation gradients&quot;
              </text>
              <rect x="14" y="57" width="260" height="18" fill="#E0F2FE" stroke="#111111" strokeWidth="1" />
              <text x="20" y="69" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
                [RETRIEVED] chunk_02 @ 11:40 (score: 0.94)
              </text>
              <text x="14" y="92" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                &gt; Chain rule propagates partial derivatives
              </text>
              <text x="14" y="109" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
                &gt; from output loss back through hidden layers...
              </text>
            </g>
          </g>
        </svg>
      );

    case 'churn-ml':
      return (
        <svg
          viewBox="0 0 640 300"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          role="img"
          aria-label="Telecom customer churn prediction feature importance and classification chart"
        >
          <defs>
            <pattern id="churn-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,17,17,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="300" fill="#FAF8F2" />
          <rect width="640" height="300" fill="url(#churn-grid)" />

          {/* Left: Feature Importance Bar Panel */}
          <g transform="translate(24, 24)">
            <rect x="5" y="5" width="278" height="248" fill="#111111" />
            <rect x="0" y="0" width="278" height="248" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="0" y="0" width="278" height="30" fill="#CCFF00" stroke="#111111" strokeWidth="2" />
            <text x="12" y="19" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              CHURN DRIVER IMPORTANCE
            </text>
            <text x="14" y="48" fill="#4A4A54" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              IBM TELECOM EDA &amp; FEATURES
            </text>

            {[
              { label: 'Contract_M2M', w: 224, val: '0.38', color: '#FF5C35', y: 72 },
              { label: 'Tenure_Months', w: 186, val: '0.29', color: '#CCFF00', y: 114 },
              { label: 'MonthlyCharges', w: 148, val: '0.19', color: '#38BDF8', y: 156 },
              { label: 'TechSupport', w: 108, val: '0.14', color: '#FEF08A', y: 198 },
            ].map((item) => (
              <g key={item.label}>
                <text x="14" y={item.y} fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
                  {item.label}
                </text>
                <text x="234" y={item.y} fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="800">
                  {item.val}
                </text>
                <rect x="14" y={item.y + 6} width="248" height="14" fill="#F7F5EE" stroke="#111111" strokeWidth="1.5" />
                <rect x="14" y={item.y + 6} width={item.w} height="14" fill={item.color} stroke="#111111" strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Right: Classification Decision Curve & Cohort Scatter */}
          <g transform="translate(322, 24)">
            <rect x="6" y="6" width="292" height="248" fill="#111111" />
            <rect x="0" y="0" width="292" height="248" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <rect x="0" y="0" width="292" height="30" fill="#38BDF8" stroke="#111111" strokeWidth="2" />
            <text x="12" y="19" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
              SCIKIT-LEARN CLASSIFIER BOUNDARY
            </text>

            {/* Plot Axes */}
            <line x1="28" y1="204" x2="270" y2="204" stroke="#111111" strokeWidth="2" />
            <line x1="28" y1="48" x2="28" y2="204" stroke="#111111" strokeWidth="2" />

            {/* Shaded ROC Area */}
            <path
              d="M 28 204 Q 76 74 160 66 T 268 52 L 268 204 Z"
              fill="#CCFF00"
              fillOpacity="0.28"
            />

            {/* ROC / Retention Curve */}
            <path
              d="M 28 204 Q 76 74 160 66 T 268 52"
              fill="none"
              stroke="#111111"
              strokeWidth="3"
            />
            <path
              d="M 28 204 L 268 52"
              fill="none"
              stroke="#4A4A54"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Scatter Points: Retained (Sky) vs At-Risk (Coral) */}
            <circle cx="62" cy="148" r="5" fill="#FF5C35" stroke="#111111" strokeWidth="1.8" />
            <circle cx="86" cy="130" r="5" fill="#FF5C35" stroke="#111111" strokeWidth="1.8" />
            <circle cx="74" cy="166" r="4.5" fill="#FF5C35" stroke="#111111" strokeWidth="1.8" />
            <circle cx="110" cy="112" r="5" fill="#FF5C35" stroke="#111111" strokeWidth="1.8" />

            <circle cx="166" cy="96" r="5" fill="#38BDF8" stroke="#111111" strokeWidth="1.8" />
            <circle cx="198" cy="84" r="5" fill="#38BDF8" stroke="#111111" strokeWidth="1.8" />
            <circle cx="222" cy="76" r="5.5" fill="#CCFF00" stroke="#111111" strokeWidth="1.8" />
            <circle cx="242" cy="64" r="5" fill="#38BDF8" stroke="#111111" strokeWidth="1.8" />

            {/* Legend */}
            <rect x="28" y="216" width="11" height="11" fill="#FF5C35" stroke="#111111" strokeWidth="1.5" />
            <text x="45" y="225" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              AT-RISK COHORT
            </text>
            <rect x="150" y="216" width="11" height="11" fill="#38BDF8" stroke="#111111" strokeWidth="1.5" />
            <text x="167" y="225" fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="800">
              RETAINED
            </text>
          </g>
        </svg>
      );
  }
}
