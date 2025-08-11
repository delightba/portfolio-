// src/components/FadeInSection.jsx
import { useInView } from "react-intersection-observer";

export default function FadeInSection({ children, className = "" }) {
  const { ref, inView } = useInView({
    threshold: 0.15, // triggers when 15% is visible
    triggerOnce: true, // only animate once
  });

  return (
    <div
      ref={ref}
      className={`${className} transform transition-all duration-700 ease-out ${
        inView
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-10 scale-95"
      }`}
    >
      {children}
    </div>
  );
}
