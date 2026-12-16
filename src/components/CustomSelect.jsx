import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export default function CustomSelect({
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  variant = "pill",
  icon: Icon = null,
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (option) => {
    onChange?.({ target: { name, value: option } });
    setOpen(false);
  };

  const isModal = variant === "modal";

  const triggerClasses = isModal
    ? `flex w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm outline-none transition ${
        open
          ? "border-[#56ACF7] ring-2 ring-[#56ACF7]/20"
          : "border-slate-200 hover:border-[#93C5FD]"
      }`
    : `flex w-full cursor-pointer items-center justify-between rounded-full bg-white text-left font-medium tracking-wide shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition ${
        Icon
          ? "px-3.5 py-2.5 text-[11px] sm:px-5 sm:py-3.5 sm:text-[13px]"
          : "px-4 py-3 text-[11px] sm:px-6 sm:py-4 sm:text-[13px]"
      } ${open ? "ring-2 ring-[#56ACF7]/45" : "focus:ring-2 focus:ring-[#56ACF7]/40"}`;

  return (
    <div ref={containerRef} className="relative w-full">
      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          required
          value={value}
          onChange={() => {}}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      )}

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
        onClick={() => setOpen((prev) => !prev)}
        className={triggerClasses}
      >
        <span className="flex min-w-0 items-center gap-2 sm:gap-3">
          {Icon && (
            <Icon className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] sm:h-4 sm:w-4" />
          )}
          <span
            className={`truncate ${
              value ? "text-slate-800" : "text-[#9CA3AF]"
            }`}
          >
            {value || placeholder}
          </span>
        </span>

        <ChevronDown
          className={`ml-2 h-3.5 w-3.5 shrink-0 transition-transform duration-200 sm:h-4 sm:w-4 ${
            open ? "rotate-180 text-[#2563EB]" : "text-[#9CA3AF]"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 z-40 mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#D8ECFF] bg-white p-1.5 shadow-[0_18px_40px_-10px_rgba(37,99,235,0.2)]"
          >
            {options.map((option) => {
              const isSelected = option === value;
              return (
                <li key={option} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-[13px] ${
                      isSelected
                        ? "bg-[#EDF6FF] font-semibold text-[#2563EB]"
                        : "text-[#374151] hover:bg-[#F3F8FF] hover:text-[#2563EB]"
                    }`}
                  >
                    <span className="truncate">{option}</span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
