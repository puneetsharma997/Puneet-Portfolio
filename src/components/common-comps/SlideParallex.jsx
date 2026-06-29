import { motion, useTransform } from "framer-motion";

export const SlideParallex = ({
  direction,
  progress,
  children,
  moveAmount = 200,
}) => {

  const dir = direction === "left" ? -1 : 1;

  const translateX = useTransform(progress, [0, 1], [0, moveAmount * dir]);

  return (
    <motion.div
      style={{
        x: translateX,
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {children}
    </motion.div>
  );
};