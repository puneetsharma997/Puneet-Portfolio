import FastMarquee from "react-fast-marquee";

const MarqueeWrapper = ({ children, direction }) => {

  const MarqueeComponent = FastMarquee.default || FastMarquee;

  return (
    <MarqueeComponent
      direction={direction}
      gradient={false}
      speed={90}
      pauseOnHover={true}
    >
      {children}
    </MarqueeComponent>
  );
};

export default MarqueeWrapper;
