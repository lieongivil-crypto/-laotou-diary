/** 卡通狗和兔子的 SVG 素材 */

export function DogIcon({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      {/* 身体 */}
      <ellipse cx="50" cy="68" rx="22" ry="18" fill="#5B8C5A" opacity="0.85" />
      {/* 头 */}
      <circle cx="50" cy="42" r="20" fill="#5B8C5A" />
      {/* 左耳（下垂） */}
      <ellipse cx="32" cy="28" rx="10" ry="16" fill="#4A7A49" transform="rotate(-15 32 28)" />
      <ellipse cx="32" cy="30" rx="6" ry="11" fill="#E8D5C0" transform="rotate(-15 32 30)" />
      {/* 右耳（下垂） */}
      <ellipse cx="68" cy="28" rx="10" ry="16" fill="#4A7A49" transform="rotate(15 68 28)" />
      <ellipse cx="68" cy="30" rx="6" ry="11" fill="#E8D5C0" transform="rotate(15 68 30)" />
      {/* 脸白 */}
      <ellipse cx="50" cy="48" rx="12" ry="10" fill="#E8D5C0" />
      {/* 眼睛 */}
      <circle cx="43" cy="39" r="3.5" fill="#1A1A1A" />
      <circle cx="57" cy="39" r="3.5" fill="#1A1A1A" />
      <circle cx="44" cy="38" r="1.2" fill="white" />
      <circle cx="58" cy="38" r="1.2" fill="white" />
      {/* 鼻子 */}
      <ellipse cx="50" cy="46" rx="4" ry="3" fill="#2C2C2C" />
      <ellipse cx="49" cy="45.5" rx="1.2" ry="0.8" fill="white" opacity="0.5" />
      {/* 嘴 */}
      <path d="M46 49 Q50 52 54 49" stroke="#1A1A1A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* 腮红 */}
      <circle cx="36" cy="47" r="3" fill="#EE3F4D" opacity="0.2" />
      <circle cx="64" cy="47" r="3" fill="#EE3F4D" opacity="0.2" />
      {/* 前爪 */}
      <ellipse cx="38" cy="72" rx="6" ry="4" fill="#4A7A49" />
      <ellipse cx="62" cy="72" rx="6" ry="4" fill="#4A7A49" />
    </svg>
  );
}

export function RabbitIcon({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      {/* 身体 */}
      <ellipse cx="50" cy="65" rx="19" ry="17" fill="#EE3F4D" opacity="0.85" />
      {/* 头 */}
      <circle cx="50" cy="40" r="18" fill="#EE3F4D" />
      {/* 左耳（竖起） */}
      <ellipse cx="38" cy="15" rx="7" ry="18" fill="#EE3F4D" transform="rotate(-5 38 15)" />
      <ellipse cx="38" cy="17" rx="4" ry="13" fill="#FFCDD2" transform="rotate(-5 38 17)" />
      {/* 右耳（竖起） */}
      <ellipse cx="62" cy="13" rx="7" ry="19" fill="#EE3F4D" transform="rotate(8 62 13)" />
      <ellipse cx="62" cy="15" rx="4" ry="14" fill="#FFCDD2" transform="rotate(8 62 15)" />
      {/* 脸白 */}
      <ellipse cx="50" cy="45" rx="11" ry="9" fill="#FFCDD2" />
      {/* 眼睛 */}
      <circle cx="43" cy="37" r="3" fill="#1A1A1A" />
      <circle cx="57" cy="37" r="3" fill="#1A1A1A" />
      <circle cx="44" cy="36" r="1" fill="white" />
      <circle cx="58" cy="36" r="1" fill="white" />
      {/* 鼻子 */}
      <ellipse cx="50" cy="43" rx="3" ry="2.2" fill="#D9444F" />
      {/* 嘴 */}
      <path d="M48 46 L46 49" stroke="#1A1A1A" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M52 46 L54 49" stroke="#1A1A1A" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M48 46 Q50 48 52 46" stroke="#1A1A1A" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* 腮红 */}
      <circle cx="37" cy="44" r="3" fill="#FF8A80" opacity="0.4" />
      <circle cx="63" cy="44" r="3" fill="#FF8A80" opacity="0.4" />
      {/* 前爪 */}
      <ellipse cx="38" cy="68" rx="5" ry="3.5" fill="#D9444F" />
      <ellipse cx="62" cy="68" rx="5" ry="3.5" fill="#D9444F" />
    </svg>
  );
}
