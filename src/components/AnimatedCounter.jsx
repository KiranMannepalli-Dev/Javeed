import { useEffect, useState } from "react";
import { animate } from "framer-motion";

export default function AnimatedCounter({
  to,
  suffix = "+",
  padZero = false,
  duration = 1.6,
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [to, duration]);

  const formatted =
    padZero && displayValue < 10 ? `0${displayValue}` : `${displayValue}`;

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}
