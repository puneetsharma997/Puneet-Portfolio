import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./preloader.scss";

const Preloader = ({ onComplete }) => {
  const overlayRef = useRef(null);
  const textRef = useRef(null);

  const greetings = ["नमस्ते", "Hello", "Bonjour", "こんにちは", "Hola", "Привет", "Ciao", "Olá", "Hallo"];

  useEffect(() => {
    // Preloader ke time page scroll na ho
    document.body.style.overflow = "hidden";

    // GSAP TIMELINE - Animations ko sequence me chalane ke liye
    const tl = gsap.timeline({
      // Jab puri animation complete ho jaye
      onComplete: () => {
        // Scroll wapas enable karo
        document.body.style.overflow = "";
        onComplete?.();
      },
    });

    // GREETINGS ANIMATION - Har greeting ko animate karna
    greetings.forEach((greeting, i) => {
      const isLast = i === greetings.length - 1;

      // Hold time: Kitni der tak greeting dikhegi
      const holdTime = isLast ? 0.12 : 0.06; // Last one thoda zyada rukega

      // TEXT UPDATE - Greeting text ko change karna
      tl.call(() => {
        if (textRef.current) textRef.current.textContent = greeting;
      });

      // FADE IN + SLIDE UP - Greeting ko dikhana
      tl.fromTo(
        textRef.current,
        {
          opacity: 0,         // Shuru me transparent
          y: 40               // Neeche se aayega (40px)
        },
        {
          opacity: 1,         // End me visible
          y: 0,               // Original position
          duration: 0.1,      // Animation speed
          ease: "power3.out"    // Easing: Fast start, slow end
        }
      );

      // HOLD + FADE OUT + SLIDE UP - Greeting ko hatana
      tl.to(
        textRef.current,
        {
          opacity: 0,                   // Transparent ho jayega
          y: -40,                        // Upar chala jayega (-40px)
          duration: 0.1,                // Animation speed
          ease: "power3.in"             // Easing: Slow start, fast end
        },
        `+=${holdTime}`                 // Delay: Pehle holdTime seconds wait karo
      );
    });

    // SLIDE OVERLAY UP - Puri preloader ko upar le jana
    tl.to(overlayRef.current, {
      yPercent: -100,                   // 100% upar chala jayega
      duration: 0.9,                     // Animation speed
      ease: "power4.inOut",              // Easing: Smooth acceleration/deceleration
    });

    // Border-radius ko simultaneously animate karo
    tl.to(
      overlayRef.current,
      {
        borderRadius: "0 0 90% 90%",
        duration: 1,
        ease: "power4.inOut",
      },
      "<" // "<" means start at same time as previous animation
    );

    // CLEANUP FUNCTION - Component unmount hone par
    return () => {
      // GSAP timeline ko destroy karo (memory leak se bachne ke liye)
      tl.kill();

      // Scroll wapas enable karo (safety ke liye)
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    // Preloader overlay - poori screen cover karega
    <div ref={overlayRef} className="preloader-overlay">
      <div className="preloader-text">
        <span ref={textRef}>• Hello</span>
      </div>
    </div>
  );
};

export default Preloader;