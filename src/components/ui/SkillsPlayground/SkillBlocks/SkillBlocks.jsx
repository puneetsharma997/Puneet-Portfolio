import { forwardRef } from "react";
import "./skillBlocks.scss";

const SkillBlocks = forwardRef(({ skill }, ref) => {

  return (
    <div
      className={`skill-block`}
      ref={ref}
    >
      <div className="skill-icon-wrapper">
        <img src={skill.icon} className="skill-icon" />
      </div>

      <span className="skill-title">
        {skill?.title}
      </span>
    </div>
  )
})

SkillBlocks.displayName = "SkillBlocks";

export default SkillBlocks
