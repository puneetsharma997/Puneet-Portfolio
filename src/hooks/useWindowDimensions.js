import { useEffect, useState } from "react";

const getWindowDimensions = () => {
  const { innerWidth: width, innerHeight: height } = window;
  return { width, height };
}

const getIsMobile = (width) => {
  return width >= 200 && width <= 500;
}

const getIsTablet = (width) => {
  return width >= 501 && width <= 1024;
}

// custom hook for window dimensions
export default function useWindowDimensions() {
  const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    ...windowDimensions,
    isMobile: getIsMobile(windowDimensions.width),
    isTablet: getIsTablet(windowDimensions.width),
  };
}