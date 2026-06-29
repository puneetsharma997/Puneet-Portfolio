// src/components/common-comps/DividerLine/DividerLine.jsx
'use client';
import { useRef, useEffect } from 'react';
import "./dividerLine.scss";

const DividerLine = ({
  width = "100%",
  margin = "",
  className = "",
}) => {
  const pathRef = useRef(null);
  const containerRef = useRef(null);

  const progress = useRef(0);
  const x = useRef(0.5);
  const time = useRef(Math.PI / 2);
  const reqId = useRef(null);

  const setPath = (prog) => {
    if (!pathRef.current || !containerRef.current) return;
    const rectWidth = containerRef.current.getBoundingClientRect().width;

    // Line draw karna (M = Move to, Q = Quadratic Curve)
    pathRef.current.setAttributeNS(
      null,
      "d",
      `M0 50 Q${rectWidth * x.current} ${50 + prog}, ${rectWidth} 50`
    );
  };

  useEffect(() => {
    setPath(0);

    const handleResize = () => setPath(progress.current);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const lerp = (start, end, amt) => start * (1 - amt) + end * amt;

  const manageMouseEnter = () => {
    if (reqId.current) {
      cancelAnimationFrame(reqId.current);
      resetAnimation();
    }
  };

  const manageMouseMove = (e) => {
    if (!containerRef.current) return;

    const { movementY, clientX } = e;
    const pathBound = containerRef.current.getBoundingClientRect();

    x.current = (clientX - pathBound.left) / pathBound.width;
    progress.current += movementY;
    setPath(progress.current);
  };

  const manageMouseLeave = () => {
    animateOut();
  };

  const animateOut = () => {
    const newProgress = progress.current * Math.sin(time.current);
    progress.current = lerp(progress.current, 0, 0.04);
    time.current += 0.2;

    setPath(newProgress);

    if (Math.abs(progress.current) > 0.75) {
      reqId.current = requestAnimationFrame(animateOut);
    } else {
      resetAnimation();
    }
  };

  const resetAnimation = () => {
    time.current = Math.PI / 2;
    progress.current = 0;
    setPath(0);
  };

  return (
    <div
      ref={containerRef}
      className={`divider-line-wrapper ${className}`}
      style={{ margin, width }}
    >
      <div
        className="hit-box"
        onMouseEnter={manageMouseEnter}
        onMouseMove={manageMouseMove}
        onMouseLeave={manageMouseLeave}
      />

      <svg className="svg-divider">
        <defs>
          <linearGradient
            id="line-gradient"
            gradientUnits="userSpaceOnUse"
            x1="0%" y1="0%" x2="100%" y2="0%"
          >
            <stop offset="0%" stopColor="var(--dividerColor)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--dividerColor)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--dividerColor)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path ref={pathRef} stroke="url(#line-gradient)" fill="none" strokeWidth="0.5" />
      </svg>

    </div>
  );
};

export default DividerLine;