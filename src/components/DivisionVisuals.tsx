"use client";

import { motion } from "framer-motion";

export function AutomationVectorVisual() {
  return (
    <div className="relative flex w-full items-center justify-center px-4 pb-8 pt-2 lg:h-full lg:min-h-[220px] lg:p-6">
      <svg
        viewBox="0 0 360 220"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        className="h-auto w-full max-w-[340px]"
        aria-hidden="true"
      >
        {/* Connecting Paths */}
        <path
          d="M66 110 H144"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M216 110 C246 110 246 58 278 58"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />
        <path
          d="M216 110 H278"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M216 110 C246 110 246 162 278 162"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />

        {/* Animated Pulses */}
        <motion.circle
          r="4"
          fill="#38BDF8"
          animate={{ cx: [66, 144], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          cy="110"
        />
        <motion.circle
          r="4"
          fill="#FB923C"
          animate={{ cx: [216, 278], opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: 0.85,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          cy="110"
        />

        {/* Input Node */}
        <rect
          x="18"
          y="86"
          width="48"
          height="48"
          rx="14"
          fill="rgba(56,189,248,0.12)"
          stroke="rgba(56,189,248,0.4)"
        />
        <circle cx="42" cy="110" r="6" fill="#38BDF8" />

        {/* Central AI Core Node */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="144"
            y="74"
            width="72"
            height="72"
            rx="20"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.32)"
          />
          <rect x="166" y="96" width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="182" y="96" width="12" height="12" rx="3" fill="#38BDF8" />
          <rect x="166" y="112" width="12" height="12" rx="3" fill="#FB923C" />
          <rect x="182" y="112" width="12" height="12" rx="3" fill="#ffffff" />
        </motion.g>

        {/* Output Nodes */}
        <rect
          x="278"
          y="38"
          width="64"
          height="40"
          rx="12"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.18)"
        />
        <rect x="292" y="55" width="36" height="6" rx="3" fill="rgba(255,255,255,0.55)" />

        <rect
          x="278"
          y="90"
          width="64"
          height="40"
          rx="12"
          fill="rgba(56,189,248,0.16)"
          stroke="rgba(56,189,248,0.55)"
        />
        <rect x="292" y="107" width="36" height="6" rx="3" fill="#38BDF8" />

        <rect
          x="278"
          y="142"
          width="64"
          height="40"
          rx="12"
          fill="rgba(251,146,60,0.16)"
          stroke="rgba(251,146,60,0.55)"
        />
        <rect x="292" y="159" width="36" height="6" rx="3" fill="#FB923C" />
      </svg>
    </div>
  );
}

export function SoftwareVectorVisual() {
  return (
    <div className="relative flex h-[170px] w-full items-center justify-center px-6 pt-6">
      <svg
        viewBox="0 0 320 150"
        fill="none"
        className="w-full max-w-[290px]"
        aria-hidden="true"
      >
        {/* Back Layer */}
        <rect
          x="44"
          y="10"
          width="232"
          height="112"
          rx="16"
          fill="rgba(0,0,0,0.03)"
          stroke="rgba(0,0,0,0.08)"
        />
        {/* Front Floating App Frame */}
        <motion.g
          animate={{ y: [-2, 3, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="24"
            y="26"
            width="272"
            height="114"
            rx="16"
            fill="#ffffff"
            stroke="rgba(0,0,0,0.1)"
          />
          <circle cx="42" cy="42" r="3" fill="#202020" fillOpacity="0.22" />
          <circle cx="53" cy="42" r="3" fill="#202020" fillOpacity="0.22" />
          <circle cx="64" cy="42" r="3" fill="#202020" fillOpacity="0.22" />
          <line
            x1="24"
            y1="56"
            x2="296"
            y2="56"
            stroke="rgba(0,0,0,0.06)"
          />
          {/* Minimal UI Skeleton */}
          <rect x="42" y="70" width="90" height="52" rx="10" fill="#0F172A" />
          <rect x="54" y="84" width="44" height="5" rx="2.5" fill="#38BDF8" />
          <rect x="54" y="96" width="60" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
          <rect x="54" y="106" width="38" height="4" rx="2" fill="rgba(255,255,255,0.25)" />

          <rect x="144" y="70" width="134" height="22" rx="7" fill="rgba(15,23,42,0.05)" />
          <rect x="154" y="78" width="64" height="5" rx="2.5" fill="#0F172A" fillOpacity="0.7" />
          <rect x="144" y="100" width="62" height="22" rx="7" fill="rgba(14,165,233,0.18)" />
          <rect x="216" y="100" width="62" height="22" rx="7" fill="rgba(249,115,22,0.2)" />
        </motion.g>
      </svg>
    </div>
  );
}

export function AiProductsVectorVisual() {
  const bars = [26, 48, 34, 62, 42, 70, 50, 32, 56, 38, 22];
  return (
    <div className="relative flex h-[170px] w-full items-center justify-center px-6 pt-6">
      <svg
        viewBox="0 0 320 150"
        fill="none"
        className="w-full max-w-[290px]"
        aria-hidden="true"
      >
        {/* Minimal Audio Waveform */}
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={46 + i * 21}
            y={70 - h / 2}
            width="9"
            height={h}
            rx="4.5"
            fill={i === 5 ? "#0F172A" : i % 2 === 0 ? "#0EA5E9" : "#F97316"}
            animate={{ scaleY: [1, 0.65, 1] }}
            transition={{
              duration: 2.2,
              delay: i * 0.12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${50.5 + i * 21}px 70px` }}
          />
        ))}

        {/* Timestamp Search Pill */}
        <rect
          x="56"
          y="112"
          width="208"
          height="28"
          rx="14"
          fill="#ffffff"
          stroke="rgba(0,0,0,0.1)"
        />
        <circle cx="74" cy="126" r="4" fill="#121212" />
        <rect x="86" y="123" width="112" height="6" rx="3" fill="rgba(0,0,0,0.18)" />
        <rect x="212" y="121" width="38" height="10" rx="5" fill="#121212" />
      </svg>
    </div>
  );
}
