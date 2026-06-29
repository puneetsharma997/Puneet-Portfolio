import "./blurBlob.scss";

const BlurBlob = ({
  className = "",
  variant = "teal", // "purple" | "teal"
  width = "16rem",
  height = "16rem",
  top,
  right,
  bottom,
  left,
}) => {
  return (
    <div
      className={`blur ${variant} ${className}`}
      style={{
        width,
        height,
        top,
        right,
        bottom,
        left,
      }}
    />
  );
};

export default BlurBlob;