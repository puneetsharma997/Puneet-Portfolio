import "./skillsMarquee.scss";
import { skills } from "../../../utils/constants";
import SkillBlocks from "../SkillsPlayground/SkillBlocks/SkillBlocks";

const SkillsMarquee = () => {
  return (
    <div className="skills-marquee-list">
      {skills.map((skill, index) => {
        return (
          <SkillBlocks
            skill={skill}
            key={skill.id || index}
          />
        )
      })
      }
    </div>
  )
}

export default SkillsMarquee
