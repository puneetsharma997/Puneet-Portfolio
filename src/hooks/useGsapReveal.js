import { useEffect } from "react";
import gsap from "gsap";

const useGsapReveal = (isOpen, overlayRef, contentRef, hamburgerRef) => {
  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const btn = hamburgerRef.current;

    if (!overlay || !content || !btn) return;

    const rect = btn.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    if (isOpen) {
      const maxRadius =
        Math.hypot(
          Math.max(originX, window.innerWidth - originX),
          Math.max(originY, window.innerHeight - originY)
        ) * 1.2;

      gsap.set(overlay, {
        visibility: "visible",
        pointerEvents: "all",
        clipPath: `circle(0px at ${originX}px ${originY}px)`,
      });

      gsap.set(content, { opacity: 0, y: 20 });

      gsap.to(overlay, {
        clipPath: `circle(${maxRadius}px at ${originX}px ${originY}px)`,
        duration: 0.6,      // fullscreen overlay enter hone ka duration
        ease: "power3.inOut",
        onComplete: () => {
          gsap.to(content, {
            opacity: 1,
            y: 0,
            duration: 0.2,  // fullscreen overlay enter hone ke baad content dikhne ke duration
            ease: "power2.out",
          });
        },
      });
    }
    else {
      gsap.to(content, {
        opacity: 0,
        y: -10,
        duration: 0.2,  // fullscreen overlay exist hone ke baad content dikhne ke duration
        ease: "power2.in",
        onComplete: () => {
          gsap.to(overlay, {
            clipPath: `circle(0px at ${originX}px ${originY}px)`,
            duration: 0.6,    // fullscreen overlay exist hone ka duration
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(overlay, {
                visibility: "hidden",
                pointerEvents: "none",
              });
            },
          });
        },
      });
    }
  }, [isOpen]);
};

export default useGsapReveal;