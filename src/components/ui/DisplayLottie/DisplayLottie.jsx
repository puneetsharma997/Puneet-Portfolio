
import "./displayLottie.scss";
import LottieModule from "lottie-react";

const Lottie = LottieModule.default;

// Custom Character Animation SVG in About Section
const DisplayLottie = ({ animationData, className = "" }) => {
  return (
    <div fallback="Loading...." className={`display-lottie-container ${className}`}>
      <Lottie
        animationData={animationData}
        loop
        autoplay
      />
    </div>
  );
};

export default DisplayLottie;
