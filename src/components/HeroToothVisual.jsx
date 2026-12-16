export default function HeroToothVisual() {
  return (
    <div className="relative flex items-end justify-center select-none">
      <div className="relative w-[220px] max-w-full sm:w-[360px] lg:w-[540px] lg:shrink-0 xl:w-[600px]">
        <img
          src="/Professional%20Dentist%20Portrait%20Cutout.png"
          alt="Professional dentist portrait"
          draggable={false}
          className="relative z-10 h-auto max-h-[300px] w-full object-contain object-bottom sm:max-h-[400px] lg:max-h-[500px] xl:max-h-[550px]"
        />
      </div>
    </div>
  );
}
