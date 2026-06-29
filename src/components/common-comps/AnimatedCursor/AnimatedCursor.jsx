// src/components/common-comps/AnimatedCursor/AnimatedCursor.jsx

import ReactAnimatedCursor from "react-animated-cursor";

const AnimatedCursor = () => {

  return (
    <ReactAnimatedCursor
      innerSize={6}
      outerSize={35}
      innerScale={1}
      outerScale={1}
      outerAlpha={0}
      trailingSpeed={6}
      innerStyle={{
        backgroundColor: `var(--cursorColor)`,
        transition: 'background-color 0.3s ease',
      }}
      outerStyle={{
        border: `2px solid var(--cursorColor)`,
        transition: 'border-color 0.3s ease',
      }}
    />
  );
};

export default AnimatedCursor;