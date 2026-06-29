import { forwardRef } from "react"; // forwardRef import karna zaroori hai
import "./customButton.scss";

// Component ko forwardRef se wrap kiya hai
const CustomButton = forwardRef(({
  text,
  icon = null,
  iconPosition = "left",
  onClick,
  className = "",
  style,
  disabled = false,
  title = ""
}, ref) => {

  const defaultStyle = {
    width: "max-content",
    height: "2.7rem",
    fontSize: "1rem",
    fontWeight: "600",
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`customBtn ${className}`}
      onClick={onClick}
      style={{ ...defaultStyle, ...style }}
      disabled={disabled}
    >
      {icon && iconPosition === "left" && (
        <span className="icon" title={text || title}>
          {icon}
        </span>
      )}

      {text && <span className="text" title={text || title}>
        {text}
      </span>}

      {icon && iconPosition === "right" && (
        <span className="icon" title={text || title}>
          {icon}
        </span>
      )}
    </button>
  );
});

CustomButton.displayName = "CustomButton";

export default CustomButton;