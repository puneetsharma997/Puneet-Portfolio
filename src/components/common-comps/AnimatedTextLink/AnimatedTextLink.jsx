import "./animatedTextLink.scss";

const AnimatedTextLink = ({
  text, href = "#", className = "", onClick,
  fontSize = "inherit", fontWeight = "inherit"
}) => {

  const cubeDepth = `calc(${fontSize} * 0.45)`;

  return (
    <a
      href={href}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`animatedTextLink ${className}`}
      data-text={text}
      style={{
        "--font-size": fontSize,
        "--font-weight": fontWeight,
        "--cube-depth": cubeDepth,
      }}
    >
      <p className="textFace textFaceFront">
        {text}
      </p>

      <p className="textFace textFaceBack">
        {text}
      </p>
    </a>
  );
};

export default AnimatedTextLink;