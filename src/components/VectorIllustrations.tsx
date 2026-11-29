import { motion } from 'framer-motion';
import type { IconName } from '../data/siteData';
import './VectorIllustrations.css';

interface ProductVectorProps {
  productId: string;
  variant?: 'cover' | 'card' | 'spotlight';
}

interface ServiceVectorProps {
  serviceId: string;
  iconName?: IconName;
}

const floatTransition = {
  duration: 4.5,
  repeat: Infinity,
  repeatType: 'reverse' as const,
  ease: 'easeInOut' as const,
};

/**
 * Animated hero vector for the Products page:
 * Layered cloud-native enterprise suite with orbital SaaS modules.
 */
export function ProductsHeroVector() {
  return (
    <div className="vector-hero-stage" aria-hidden="true">
      <div className="vector-hero-glow" />
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="vector-hero-svg"
      >
        <defs>
          <linearGradient id="prodHeroGrad" x1="0" y1="0" x2="520" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0158FF" />
            <stop offset="100%" stopColor="#0099FF" />
          </linearGradient>
        </defs>

        <g opacity="0.22" stroke="currentColor" strokeWidth="1">
          <path d="M60 70 H460 M60 140 H460 M60 210 H460 M60 280 H460 M60 350 H460" strokeDasharray="4 6" />
          <path d="M100 40 V380 M180 40 V380 M260 40 V380 M340 40 V380 M420 40 V380" strokeDasharray="4 6" />
        </g>

        <circle cx="260" cy="210" r="158" stroke="url(#prodHeroGrad)" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.35" />
        <circle cx="260" cy="210" r="112" stroke="#0099FF" strokeWidth="1" opacity="0.25" />

        <motion.g animate={{ y: [-4, 4] }} transition={floatTransition}>
          <rect x="115" y="92" width="290" height="216" rx="22" className="vec-surface-card" stroke="url(#prodHeroGrad)" strokeWidth="1.75" />
          <rect x="115" y="92" width="290" height="36" rx="22" fill="url(#prodHeroGrad)" opacity="0.12" />
          <circle cx="140" cy="110" r="4.5" fill="#0158FF" />
          <circle cx="155" cy="110" r="4.5" fill="#0099FF" />
          <circle cx="170" cy="110" r="4.5" fill="#38BDF8" opacity="0.6" />
          <rect x="295" y="103" width="90" height="14" rx="7" fill="url(#prodHeroGrad)" opacity="0.22" />

          <rect x="135" y="144" width="76" height="52" rx="12" className="vec-inner-tile" />
          <rect x="145" y="156" width="32" height="6" rx="3" fill="#0158FF" opacity="0.7" />
          <rect x="145" y="168" width="52" height="14" rx="4" fill="url(#prodHeroGrad)" opacity="0.85" />

          <rect x="222" y="144" width="76" height="52" rx="12" className="vec-inner-tile" />
          <rect x="232" y="156" width="36" height="6" rx="3" fill="#0099FF" opacity="0.7" />
          <rect x="232" y="168" width="48" height="14" rx="4" fill="#10B981" opacity="0.8" />

          <rect x="309" y="144" width="76" height="52" rx="12" className="vec-inner-tile" />
          <rect x="319" y="156" width="28" height="6" rx="3" fill="#0158FF" opacity="0.7" />
          <rect x="319" y="168" width="50" height="14" rx="4" fill="#38BDF8" opacity="0.85" />

          <rect x="135" y="208" width="250" height="82" rx="14" className="vec-inner-tile" />
          <motion.path
            d="M150 268 C178 266, 192 240, 220 244 C248 248, 265 222, 294 228 C322 234, 342 216, 370 218"
            stroke="url(#prodHeroGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0.2, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          <circle cx="294" cy="228" r="5" fill="#0158FF" />
          <circle cx="370" cy="218" r="5" fill="#0099FF" />
        </motion.g>

        <motion.g animate={{ y: [5, -6] }} transition={{ ...floatTransition, duration: 3.8 }}>
          <rect x="36" y="148" width="112" height="54" rx="16" className="vec-float-pill" stroke="#0158FF" strokeOpacity="0.35" strokeWidth="1.25" />
          <circle cx="62" cy="175" r="14" fill="#0158FF" fillOpacity="0.14" />
          <path d="M62 167 L69 170 V175.5 C69 179.5 66 182.8 62 184 C58 182.8 55 179.5 55 175.5 V170 L62 167 Z" fill="#0158FF" />
          <rect x="84" y="166" width="48" height="7" rx="3.5" className="vec-line-strong" />
          <rect x="84" y="179" width="34" height="5" rx="2.5" className="vec-line-soft" />
        </motion.g>

        <motion.g animate={{ y: [-6, 5] }} transition={{ ...floatTransition, duration: 4.1 }}>
          <rect x="368" y="64" width="122" height="56" rx="16" className="vec-float-pill" stroke="#0099FF" strokeOpacity="0.4" strokeWidth="1.25" />
          <circle cx="394" cy="92" r="14" fill="url(#prodHeroGrad)" />
          <path d="M394 84 L396.5 89.5 L402 92 L396.5 94.5 L394 100 L391.5 94.5 L386 92 L391.5 89.5 Z" fill="#FFFFFF" />
          <rect x="416" y="83" width="56" height="7" rx="3.5" className="vec-line-strong" />
          <rect x="416" y="96" width="40" height="5" rx="2.5" className="vec-line-soft" />
        </motion.g>

        <motion.g animate={{ y: [4, -4] }} transition={{ ...floatTransition, duration: 5 }}>
          <rect x="166" y="326" width="188" height="48" rx="24" className="vec-float-pill" stroke="#0158FF" strokeOpacity="0.3" strokeWidth="1.25" />
          <circle cx="194" cy="350" r="10" fill="#10B981" fillOpacity="0.18" />
          <path d="M189.5 350 L193 353.5 L199 347" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="214" y="346" width="118" height="8" rx="4" className="vec-line-strong" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Animated hero vector for the Services page:
 * Engineering pipeline, AI node graph, and cloud deployment cluster.
 */
export function ServicesHeroVector() {
  return (
    <div className="vector-hero-stage" aria-hidden="true">
      <div className="vector-hero-glow" />
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="vector-hero-svg"
      >
        <defs>
          <linearGradient id="svcHeroGrad" x1="0" y1="0" x2="520" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0158FF" />
            <stop offset="100%" stopColor="#0099FF" />
          </linearGradient>
        </defs>

        <motion.path
          d="M110 130 C180 130, 185 210, 260 210 C335 210, 340 120, 410 120"
          stroke="url(#svcHeroGrad)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -48 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M110 290 C185 290, 190 210, 260 210 C335 210, 340 295, 410 295"
          stroke="#0099FF"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          opacity="0.7"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -48 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        <motion.g
          animate={{ scale: [0.98, 1.03] }}
          transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          style={{ transformOrigin: '260px 210px' }}
        >
          <circle cx="260" cy="210" r="64" fill="url(#svcHeroGrad)" fillOpacity="0.1" stroke="url(#svcHeroGrad)" strokeWidth="2" />
          <circle cx="260" cy="210" r="44" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.5" />
          <path d="M244 202 L260 193 L276 202 V218 L260 227 L244 218 V202 Z" fill="url(#svcHeroGrad)" fillOpacity="0.2" stroke="#0158FF" strokeWidth="2" />
          <circle cx="260" cy="210" r="6" fill="#0158FF" />
        </motion.g>

        <motion.g animate={{ y: [-4, 4] }} transition={floatTransition}>
          <rect x="44" y="88" width="132" height="84" rx="18" className="vec-surface-card" stroke="#0158FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="60" y="106" width="42" height="8" rx="4" fill="#0158FF" />
          <rect x="60" y="124" width="94" height="6" rx="3" className="vec-line-strong" />
          <rect x="60" y="138" width="72" height="6" rx="3" className="vec-line-soft" />
          <rect x="60" y="152" width="54" height="6" rx="3" fill="#0099FF" opacity="0.65" />
        </motion.g>

        <motion.g animate={{ y: [4, -4] }} transition={{ ...floatTransition, duration: 4 }}>
          <rect x="44" y="248" width="132" height="84" rx="18" className="vec-surface-card" stroke="#0099FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="74" cy="290" r="18" fill="#0158FF" fillOpacity="0.14" />
          <path d="M74 279 L83 283 V290 C83 295.5 79.2 300 74 302 C68.8 300 65 295.5 65 290 V283 L74 279 Z" fill="#0158FF" />
          <rect x="102" y="279" width="56" height="8" rx="4" className="vec-line-strong" />
          <rect x="102" y="294" width="42" height="6" rx="3" fill="#10B981" opacity="0.85" />
        </motion.g>

        <motion.g animate={{ y: [5, -5] }} transition={{ ...floatTransition, duration: 3.7 }}>
          <rect x="344" y="78" width="132" height="84" rx="18" className="vec-surface-card" stroke="#0099FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="364" y="128" width="14" height="20" rx="4" fill="#0099FF" opacity="0.5" />
          <rect x="386" y="116" width="14" height="32" rx="4" fill="#0158FF" opacity="0.75" />
          <rect x="408" y="102" width="14" height="46" rx="4" fill="url(#svcHeroGrad)" />
          <rect x="430" y="92" width="14" height="56" rx="4" fill="#10B981" opacity="0.85" />
        </motion.g>

        <motion.g animate={{ y: [-5, 5] }} transition={{ ...floatTransition, duration: 4.3 }}>
          <rect x="344" y="252" width="132" height="84" rx="18" className="vec-surface-card" stroke="#0158FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <path
            d="M384 302 H436 C443.7 302 450 295.7 450 288 C450 280.9 444.7 275 437.8 274.1 C435.5 264.9 427.2 258 417.3 258 C406.1 258 396.9 266.8 396.2 277.8 C395.3 277.6 394.3 277.5 393.3 277.5 C385.4 277.5 379 283.9 379 291.8 C379 297.5 381.1 302 384 302 Z"
            fill="url(#svcHeroGrad)"
            fillOpacity="0.2"
            stroke="#0158FF"
            strokeWidth="2"
          />
          <circle cx="410" cy="316" r="4" fill="#10B981" />
          <rect x="420" y="313" width="38" height="6" rx="3" className="vec-line-soft" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Distinct, domain-specific vector artwork for every single Enterprise Software Product.
 */
export function ProductVectorArt({ productId, variant = 'card' }: ProductVectorProps) {
  const isCover = variant === 'cover';
  const panelClass = isCover ? 'vec-cover-panel' : 'vec-surface-card';

  const renderScene = () => {
    switch (productId) {
      case 'anoraya-erp':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <rect x="18" y="20" width="150" height="106" rx="14" className={panelClass} />
            <rect x="32" y="36" width="54" height="8" rx="4" fill="currentColor" opacity="0.7" />
            <rect x="32" y="54" width="36" height="54" rx="6" fill="#0099FF" opacity="0.28" />
            <rect x="76" y="68" width="36" height="40" rx="6" fill="#0158FF" opacity="0.55" />
            <rect x="120" y="46" width="36" height="62" rx="6" fill="#38BDF8" opacity="0.85" />
            <g transform="translate(184, 34)">
              <path d="M40 4 L76 22 V64 L40 82 L4 64 V22 L40 4 Z" fill="#0158FF" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.75" />
              <path d="M40 4 V42 M40 42 L76 22 M40 42 L4 22" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
            </g>
          </svg>
        );
      case 'anoraya-crm':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <rect x="18" y="22" width="72" height="104" rx="12" className={panelClass} />
            <rect x="104" y="22" width="72" height="104" rx="12" className={panelClass} />
            <rect x="190" y="22" width="72" height="104" rx="12" className={panelClass} />
            <rect x="28" y="34" width="36" height="6" rx="3" fill="#38BDF8" />
            <rect x="28" y="50" width="52" height="24" rx="6" fill="currentColor" opacity="0.16" />
            <rect x="28" y="82" width="52" height="24" rx="6" fill="currentColor" opacity="0.12" />
            <rect x="114" y="34" width="40" height="6" rx="3" fill="#0099FF" />
            <rect x="114" y="50" width="52" height="30" rx="6" fill="#0158FF" opacity="0.45" />
            <rect x="200" y="34" width="34" height="6" rx="3" fill="#10B981" />
            <rect x="200" y="50" width="52" height="26" rx="6" fill="#10B981" opacity="0.35" />
            <circle cx="240" cy="63" r="6" fill="#10B981" />
          </svg>
        );
      case 'anoraya-social-studio':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <circle cx="140" cy="75" r="54" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="140" cy="75" r="32" fill="#0158FF" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="140" cy="75" r="12" fill="#38BDF8" />
            <circle cx="72" cy="48" r="16" className={panelClass} stroke="currentColor" strokeOpacity="0.4" />
            <circle cx="208" cy="48" r="16" className={panelClass} stroke="currentColor" strokeOpacity="0.4" />
            <circle cx="72" cy="108" r="16" className={panelClass} stroke="currentColor" strokeOpacity="0.4" />
            <circle cx="208" cy="108" r="16" className={panelClass} stroke="currentColor" strokeOpacity="0.4" />
            <path d="M87 54 L112 65 M193 54 L168 65 M87 100 L112 86 M193 100 L168 86" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>
        );
      case 'anoraya-ai-workspace':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <rect x="24" y="26" width="120" height="98" rx="14" className={panelClass} />
            <rect x="38" y="42" width="72" height="8" rx="4" fill="#38BDF8" />
            <rect x="38" y="60" width="90" height="6" rx="3" fill="currentColor" opacity="0.35" />
            <rect x="38" y="74" width="78" height="6" rx="3" fill="currentColor" opacity="0.25" />
            <rect x="38" y="92" width="54" height="16" rx="8" fill="#0158FF" opacity="0.55" />
            <circle cx="206" cy="75" r="42" fill="#0099FF" fillOpacity="0.16" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M206 46 L213 68 L235 75 L213 82 L206 104 L199 82 L177 75 L199 68 Z" fill="#38BDF8" />
            <path d="M144 75 H164" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="3 3" />
          </svg>
        );
      case 'anoraya-flow':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <path d="M74 75 H122 C135 75, 135 45, 152 45 H196" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M122 75 C135 75, 135 105, 152 105 H196" stroke="#0158FF" strokeWidth="2.5" />
            <rect x="24" y="54" width="52" height="42" rx="12" className={panelClass} stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="50" cy="75" r="10" fill="#0158FF" />
            <rect x="196" y="24" width="60" height="42" rx="12" className={panelClass} />
            <rect x="210" y="41" width="32" height="8" rx="4" fill="#38BDF8" />
            <rect x="196" y="84" width="60" height="42" rx="12" className={panelClass} />
            <rect x="210" y="101" width="32" height="8" rx="4" fill="#10B981" />
          </svg>
        );
      case 'anoraya-commerce':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <rect x="28" y="22" width="146" height="106" rx="14" className={panelClass} />
            <rect x="42" y="36" width="52" height="44" rx="8" fill="#0158FF" opacity="0.28" />
            <rect x="104" y="38" width="54" height="8" rx="4" fill="currentColor" opacity="0.6" />
            <rect x="104" y="54" width="40" height="6" rx="3" fill="currentColor" opacity="0.3" />
            <rect x="104" y="68" width="46" height="14" rx="7" fill="#10B981" opacity="0.75" />
            <rect x="42" y="92" width="116" height="22" rx="8" fill="currentColor" opacity="0.1" />
            <rect x="190" y="44" width="62" height="64" rx="14" className={panelClass} stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M208 76 L217 85 L236 66" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'anoraya-desk':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Shared inbox chat bubbles + SLA gauge */}
            <rect x="22" y="22" width="148" height="46" rx="14" className={panelClass} />
            <circle cx="44" cy="45" r="11" fill="#10B981" fillOpacity="0.22" />
            <circle cx="44" cy="45" r="5" fill="#10B981" />
            <rect x="64" y="37" width="82" height="7" rx="3.5" fill="currentColor" opacity="0.55" />
            <rect x="64" y="49" width="56" height="5" rx="2.5" fill="currentColor" opacity="0.28" />
            <rect x="40" y="80" width="144" height="46" rx="14" className={panelClass} stroke="#0099FF" strokeOpacity="0.45" strokeWidth="1.25" />
            <rect x="56" y="95" width="90" height="7" rx="3.5" fill="#0099FF" opacity="0.8" />
            <rect x="56" y="107" width="64" height="5" rx="2.5" fill="currentColor" opacity="0.3" />
            {/* SLA Ring */}
            <circle cx="226" cy="75" r="32" stroke="currentColor" strokeOpacity="0.16" strokeWidth="7" />
            <circle cx="226" cy="75" r="32" stroke="#0158FF" strokeWidth="7" strokeDasharray="150 210" strokeLinecap="round" transform="rotate(-90 226 75)" />
            <path d="M218 75 L224 81 L236 69" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'anoraya-book':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Calendar grid + timezone clock */}
            <rect x="24" y="20" width="150" height="110" rx="16" className={panelClass} />
            <rect x="24" y="20" width="150" height="28" rx="16" fill="#0158FF" opacity="0.16" />
            <circle cx="46" cy="34" r="4" fill="#0158FF" />
            <circle cx="62" cy="34" r="4" fill="#0099FF" />
            <rect x="38" y="60" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            <rect x="70" y="60" width="24" height="18" rx="5" fill="#0158FF" opacity="0.7" />
            <rect x="102" y="60" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            <rect x="134" y="60" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            <rect x="38" y="88" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            <rect x="70" y="88" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            <rect x="102" y="88" width="24" height="18" rx="5" fill="#10B981" opacity="0.75" />
            <rect x="134" y="88" width="24" height="18" rx="5" fill="currentColor" opacity="0.14" />
            {/* Clock */}
            <circle cx="222" cy="75" r="34" className={panelClass} stroke="#0099FF" strokeWidth="1.75" />
            <path d="M222 55 V75 L236 83" stroke="#0158FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="222" cy="75" r="4" fill="#38BDF8" />
          </svg>
        );
      case 'anoraya-hrms':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Org hierarchy + payslip bars */}
            <rect x="106" y="20" width="68" height="28" rx="10" className={panelClass} stroke="#0158FF" strokeWidth="1.5" />
            <circle cx="122" cy="34" r="6" fill="#0158FF" />
            <rect x="134" y="31" width="28" height="6" rx="3" fill="currentColor" opacity="0.55" />
            <path d="M140 48 V64 M70 64 H210 M70 64 V78 M140 64 V78 M210 64 V78" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.75" />
            <rect x="34" y="78" width="72" height="50" rx="12" className={panelClass} />
            <circle cx="52" cy="96" r="7" fill="#0099FF" />
            <rect x="44" y="110" width="52" height="6" rx="3" fill="currentColor" opacity="0.3" />
            <rect x="114" y="78" width="52" height="50" rx="12" className={panelClass} />
            <circle cx="140" cy="96" r="7" fill="#10B981" />
            <rect x="124" y="110" width="32" height="6" rx="3" fill="#10B981" opacity="0.6" />
            <rect x="174" y="78" width="72" height="50" rx="12" className={panelClass} />
            <circle cx="192" cy="96" r="7" fill="#38BDF8" />
            <rect x="184" y="110" width="52" height="6" rx="3" fill="currentColor" opacity="0.3" />
          </svg>
        );
      case 'anoraya-bi':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            <rect x="22" y="20" width="236" height="110" rx="16" className={panelClass} />
            {/* Donut chart on left */}
            <circle cx="78" cy="75" r="32" stroke="currentColor" strokeOpacity="0.14" strokeWidth="12" />
            <circle cx="78" cy="75" r="32" stroke="#0158FF" strokeWidth="12" strokeDasharray="110 210" strokeLinecap="round" transform="rotate(-90 78 75)" />
            <circle cx="78" cy="75" r="32" stroke="#38BDF8" strokeWidth="12" strokeDasharray="55 210" strokeLinecap="round" transform="rotate(105 78 75)" />
            {/* Trend area + bars on right */}
            <path d="M132 104 L156 80 L182 88 L208 54 L236 62" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="208" cy="54" r="5" fill="#10B981" />
            <rect x="132" y="34" width="46" height="7" rx="3.5" fill="currentColor" opacity="0.55" />
            <rect x="188" y="34" width="48" height="7" rx="3.5" fill="#0158FF" opacity="0.6" />
          </svg>
        );
      case 'anoraya-academy':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Video player stage + graduation cap/certificate */}
            <rect x="22" y="22" width="154" height="106" rx="14" className={panelClass} />
            <rect x="36" y="36" width="126" height="58" rx="10" fill="#0158FF" fillOpacity="0.15" />
            <circle cx="99" cy="65" r="16" fill="#0158FF" />
            <path d="M95 58 L107 65 L95 72 V58 Z" fill="#FFFFFF" />
            <rect x="36" y="106" width="126" height="6" rx="3" fill="currentColor" opacity="0.18" />
            <rect x="36" y="106" width="84" height="6" rx="3" fill="#0099FF" />
            {/* Certificate badge */}
            <rect x="190" y="32" width="66" height="86" rx="12" className={panelClass} stroke="#10B981" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="223" cy="62" r="14" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.5" />
            <path d="M217 62 L221 66 L229 58" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="204" y="88" width="38" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="210" y="100" width="26" height="5" rx="2.5" fill="currentColor" opacity="0.25" />
          </svg>
        );
      case 'anoraya-clinic':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* EMR Card + ECG Pulse */}
            <rect x="24" y="22" width="232" height="106" rx="16" className={panelClass} />
            <rect x="42" y="40" width="32" height="32" rx="9" fill="#10B981" fillOpacity="0.18" />
            <path d="M58 47 V65 M49 56 H67" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="86" y="44" width="86" height="8" rx="4" fill="currentColor" opacity="0.6" />
            <rect x="86" y="58" width="56" height="6" rx="3" fill="currentColor" opacity="0.3" />
            <path
              d="M42 102 H88 L98 84 L110 116 L122 76 L134 108 L144 96 H236"
              stroke="#0158FF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="236" cy="96" r="4.5" fill="#10B981" />
          </svg>
        );
      case 'anoraya-siem':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Radar sweep + live threat log lines */}
            <circle cx="84" cy="75" r="46" className={panelClass} stroke="#0158FF" strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="84" cy="75" r="28" stroke="#0099FF" strokeOpacity="0.35" strokeWidth="1.25" strokeDasharray="4 4" />
            <path d="M84 75 L118 44" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="84" cy="75" r="6" fill="#0158FF" />
            <circle cx="106" cy="56" r="4.5" fill="#10B981" />
            <rect x="148" y="30" width="110" height="24" rx="8" className={panelClass} />
            <circle cx="164" cy="42" r="4" fill="#10B981" />
            <rect x="176" y="39" width="66" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="148" y="63" width="110" height="24" rx="8" className={panelClass} />
            <circle cx="164" cy="75" r="4" fill="#38BDF8" />
            <rect x="176" y="72" width="54" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="148" y="96" width="110" height="24" rx="8" className={panelClass} />
            <circle cx="164" cy="108" r="4" fill="#0158FF" />
            <rect x="176" y="105" width="70" height="6" rx="3" fill="currentColor" opacity="0.45" />
          </svg>
        );
      case 'anoraya-vault':
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Zero-knowledge encrypted vault door + key */}
            <rect x="44" y="24" width="118" height="102" rx="16" className={panelClass} stroke="#0158FF" strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x="85" y="68" width="36" height="28" rx="7" fill="#0158FF" />
            <path d="M93 68 V58 C93 52.5 97.5 48 103 48 C108.5 48 113 52.5 113 58 V68" stroke="#38BDF8" strokeWidth="3" />
            <circle cx="103" cy="82" r="4" fill="#FFFFFF" />
            {/* Encrypted token pills */}
            <rect x="178" y="36" width="76" height="22" rx="11" className={panelClass} />
            <circle cx="192" cy="47" r="4" fill="#10B981" />
            <rect x="202" y="44" width="40" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="178" y="68" width="76" height="22" rx="11" className={panelClass} />
            <circle cx="192" cy="79" r="4" fill="#38BDF8" />
            <rect x="202" y="76" width="34" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="178" y="100" width="76" height="22" rx="11" className={panelClass} />
            <circle cx="192" cy="111" r="4" fill="#0158FF" />
            <rect x="202" y="108" width="42" height="6" rx="3" fill="currentColor" opacity="0.45" />
          </svg>
        );
      case 'anoraya-zerotrust-vpn':
      default:
        return (
          <svg viewBox="0 0 280 150" fill="none" className="vec-art-svg">
            {/* Peer-to-peer WireGuard mesh topology */}
            <path d="M64 44 L216 44 L140 112 Z" stroke="#0099FF" strokeWidth="2" strokeDasharray="5 4" />
            <path d="M64 44 L140 75 L216 44 M140 75 L140 112" stroke="#0158FF" strokeWidth="1.75" opacity="0.65" />
            <circle cx="64" cy="44" r="18" className={panelClass} stroke="#0158FF" strokeWidth="1.5" />
            <circle cx="64" cy="44" r="6" fill="#0158FF" />
            <circle cx="216" cy="44" r="18" className={panelClass} stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="216" cy="44" r="6" fill="#38BDF8" />
            <circle cx="140" cy="112" r="18" className={panelClass} stroke="#10B981" strokeWidth="1.5" />
            <circle cx="140" cy="112" r="6" fill="#10B981" />
            <circle cx="140" cy="72" r="12" fill="#0158FF" />
            <path d="M136 72 L139 75 L145 69" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  return (
    <div className={`vec-art-wrapper vec-variant-${variant}`} aria-hidden="true">
      {renderScene()}
    </div>
  );
}

/**
 * Distinct, domain-specific vector artwork for every single Service.
 */
export function ServiceVectorArt({ serviceId }: ServiceVectorProps) {
  const renderScene = () => {
    switch (serviceId) {
      case 'ai-agents-rag':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <path d="M52 60 H112 M168 60 H228" stroke="#0099FF" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="52" cy="60" r="18" className="vec-surface-card" stroke="#0158FF" strokeWidth="1.5" />
            <circle cx="52" cy="60" r="6" fill="#0158FF" />
            <rect x="112" y="30" width="56" height="60" rx="14" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.75" />
            <path d="M140 44 L144 55 L155 59 L144 63 L140 74 L136 63 L125 59 L136 55 Z" fill="#0158FF" />
            <circle cx="228" cy="60" r="18" className="vec-surface-card" stroke="#10B981" strokeWidth="1.5" />
            <path d="M221 60 L226 65 L236 55" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'custom-software-saas':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <rect x="34" y="18" width="146" height="84" rx="14" className="vec-surface-card" stroke="#0158FF" strokeOpacity="0.3" />
            <circle cx="52" cy="34" r="4" fill="#0158FF" />
            <circle cx="64" cy="34" r="4" fill="#0099FF" />
            <rect x="48" y="48" width="64" height="8" rx="4" fill="#0158FF" opacity="0.75" />
            <rect x="48" y="64" width="112" height="6" rx="3" fill="currentColor" opacity="0.25" />
            <rect x="48" y="78" width="84" height="6" rx="3" fill="#0099FF" opacity="0.45" />
            {/* Database cylinder */}
            <ellipse cx="222" cy="38" rx="26" ry="10" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.5" />
            <path d="M196 38 V82 C196 87.5 207.6 92 222 92 C236.4 92 248 87.5 248 82 V38" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.5" />
            <path d="M196 60 C196 65.5 207.6 70 222 70 C236.4 70 248 65.5 248 60" stroke="#0158FF" strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>
        );
      case 'social-media-marketing':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            {/* Content cards & engagement waves */}
            <rect x="30" y="22" width="96" height="76" rx="12" className="vec-surface-card" stroke="#0099FF" strokeOpacity="0.35" />
            <rect x="42" y="34" width="72" height="32" rx="7" fill="#0158FF" opacity="0.18" />
            <circle cx="52" cy="80" r="6" fill="#10B981" />
            <rect x="64" y="77" width="44" height="6" rx="3" fill="currentColor" opacity="0.4" />
            <rect x="148" y="22" width="102" height="34" rx="10" className="vec-surface-card" />
            <circle cx="166" cy="39" r="7" fill="#0158FF" />
            <rect x="180" y="36" width="54" height="6" rx="3" fill="currentColor" opacity="0.45" />
            <rect x="148" y="64" width="102" height="34" rx="10" className="vec-surface-card" />
            <circle cx="166" cy="81" r="7" fill="#38BDF8" />
            <rect x="180" y="78" width="46" height="6" rx="3" fill="currentColor" opacity="0.45" />
          </svg>
        );
      case 'performance-seo-growth':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <rect x="34" y="18" width="212" height="84" rx="14" className="vec-surface-card" />
            <rect x="54" y="66" width="18" height="22" rx="5" fill="#0099FF" opacity="0.4" />
            <rect x="82" y="54" width="18" height="34" rx="5" fill="#0158FF" opacity="0.65" />
            <rect x="110" y="40" width="18" height="48" rx="5" fill="#0158FF" />
            <path d="M150 78 L178 54 L198 62 L226 34" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="226" cy="34" r="5" fill="#10B981" />
          </svg>
        );
      case 'mobile-app-engineering':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            {/* Dual mobile screens */}
            <rect x="66" y="16" width="58" height="90" rx="12" className="vec-surface-card" stroke="#0158FF" strokeWidth="1.5" />
            <rect x="84" y="22" width="22" height="4" rx="2" fill="currentColor" opacity="0.3" />
            <rect x="76" y="34" width="38" height="28" rx="6" fill="#0158FF" opacity="0.22" />
            <rect x="76" y="68" width="38" height="6" rx="3" fill="currentColor" opacity="0.4" />
            <rect x="76" y="80" width="26" height="6" rx="3" fill="#10B981" opacity="0.7" />
            <rect x="156" y="20" width="58" height="86" rx="12" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.5" />
            <rect x="166" y="34" width="38" height="20" rx="6" fill="#38BDF8" opacity="0.25" />
            <rect x="166" y="62" width="38" height="28" rx="6" fill="#0158FF" opacity="0.16" />
            <path d="M124 60 H156" stroke="#10B981" strokeWidth="2" strokeDasharray="3 3" />
          </svg>
        );
      case 'enterprise-platform-customization':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            {/* Modular stacked architecture layers */}
            <path d="M140 18 L210 42 L140 66 L70 42 Z" className="vec-surface-card" stroke="#38BDF8" strokeWidth="1.75" />
            <path d="M70 60 L140 84 L210 60" stroke="#0099FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M70 78 L140 102 L210 78" stroke="#0158FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'workflow-api-integration':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            {/* API webhook bridge */}
            <rect x="30" y="38" width="56" height="44" rx="12" className="vec-surface-card" stroke="#0158FF" strokeWidth="1.5" />
            <rect x="112" y="38" width="56" height="44" rx="12" className="vec-surface-card" stroke="#0099FF" strokeWidth="1.5" />
            <rect x="194" y="38" width="56" height="44" rx="12" className="vec-surface-card" stroke="#10B981" strokeWidth="1.5" />
            <path d="M86 60 H112 M168 60 H194" stroke="#0158FF" strokeWidth="2.5" />
            <circle cx="58" cy="60" r="8" fill="#0158FF" opacity="0.8" />
            <circle cx="140" cy="60" r="8" fill="#38BDF8" />
            <path d="M215 60 L220 65 L230 55" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'cloud-devops-selfhosting':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <rect x="44" y="22" width="192" height="28" rx="8" className="vec-surface-card" stroke="#0158FF" strokeOpacity="0.35" />
            <rect x="44" y="60" width="192" height="28" rx="8" className="vec-surface-card" stroke="#0099FF" strokeOpacity="0.35" />
            <circle cx="64" cy="36" r="5" fill="#10B981" />
            <circle cx="64" cy="74" r="5" fill="#38BDF8" />
            <rect x="82" y="32" width="90" height="8" rx="4" fill="currentColor" opacity="0.35" />
            <rect x="82" y="70" width="110" height="8" rx="4" fill="currentColor" opacity="0.35" />
            <rect x="196" y="31" width="26" height="10" rx="5" fill="#10B981" opacity="0.25" />
            <rect x="196" y="69" width="26" height="10" rx="5" fill="#0158FF" opacity="0.25" />
          </svg>
        );
      case 'vapt-security-audits':
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <rect x="42" y="20" width="132" height="80" rx="12" className="vec-surface-card" stroke="currentColor" strokeOpacity="0.2" />
            <rect x="58" y="36" width="68" height="7" rx="3.5" fill="#0158FF" opacity="0.65" />
            <rect x="58" y="52" width="92" height="6" rx="3" fill="currentColor" opacity="0.25" />
            <rect x="58" y="66" width="76" height="6" rx="3" fill="currentColor" opacity="0.25" />
            {/* Magnifier + Shield check */}
            <circle cx="198" cy="56" r="28" className="vec-surface-card" stroke="#0158FF" strokeWidth="2.5" />
            <path d="M218 76 L236 94" stroke="#0158FF" strokeWidth="4" strokeLinecap="round" />
            <path d="M188 56 L195 63 L210 48" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'zerotrust-soc-hardening':
      default:
        return (
          <svg viewBox="0 0 280 120" fill="none" className="vec-art-svg">
            <circle cx="140" cy="60" r="46" stroke="#0158FF" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M140 20 L174 34 V62 C174 83 159 98 140 105 C121 98 106 83 106 62 V34 L140 20 Z" fill="#0158FF" fillOpacity="0.16" stroke="#0158FF" strokeWidth="2" />
            <path d="M128 61 L136 69 L154 51" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  return (
    <div className="vec-art-wrapper vec-variant-service" aria-hidden="true">
      {renderScene()}
    </div>
  );
}
