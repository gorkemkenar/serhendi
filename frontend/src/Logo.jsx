import logoImg from './assets/logo.jpg';

// --- SİLİVRİ SERHENDİ ÖZEL YEŞİL & ALTIN LOGO ---
export default function SilivriSerhendiLogo({ className = 'w-11 h-11', showText = true, dark = false }) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
      <img
        src={logoImg}
        alt="SİLİVRİ SERHENDİ Logo"
        className={`${className} shrink-0 object-cover rounded-xl`}
      />
      {showText && (
        <div className="leading-tight min-w-0">
          <div className={`text-sm sm:text-base font-black tracking-wide truncate ${dark ? 'text-white' : 'text-[#0f6b36]'}`}>
            SİLİVRİ SERHENDİ
          </div>
          <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#b8952b] truncate">
            BİRİM &amp; CARİ TAKİP SİSTEMİ
          </div>
        </div>
      )}
    </div>
  );
}
