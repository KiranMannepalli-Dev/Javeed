export default function HeroToothVisual() {
  return (
    <div className="relative flex items-end justify-center select-none">
      <div className="relative w-[215px] max-w-full sm:w-[440px] lg:w-[680px] lg:shrink-0 xl:w-[760px]">
        <img
          src="/Friendly%20Dentist%20with%20Dental%20Tools.png"
          alt="Friendly dentist with dental tools"
          draggable={false}
          className="relative z-10 h-auto w-full object-contain lg:max-w-none"
        />
      </div>
    </div>
  );
}
