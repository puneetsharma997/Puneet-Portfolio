import "./sectionHeading.scss";

// All the heading and sub-heading of about, projects, skills, and contact
const SectionHeading = ({ firstHeading, secondHeading, firstHeadClassName = "", secondHeadClassName = "" }) => {
  return (
    <div className="section-heading-container">
      <span className={`first-heading ${firstHeadClassName}`}>
        {firstHeading}
      </span>

      <h2 className={`second-heading ${secondHeadClassName}`}>
        {secondHeading.split("").map((char, index) => (
          <span key={index} className="letter">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h2>
    </div>
  );
};

export default SectionHeading;
