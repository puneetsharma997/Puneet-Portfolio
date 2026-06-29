import "./skills.scss"
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../../utils/motion.js";
import SectionHeading from "../../components/common-comps/SectionHeading/SectionHeading.jsx";
import SkillsPlayground from "../../components/ui/SkillsPlayground/SkillsPlayground.jsx";
import useWindowDimensions from "../../hooks/useWindowDimensions.js";
import MarqueeWrapper from "../../components/ui/MarqueeWrapper/MarqueeWrapper.jsx";
import SkillsMarquee from "../../components/ui/SkillsMarquee/SkillsMarquee.jsx";

const Skills = () => {
  // custom hook
  const { isMobile } = useWindowDimensions();

  return (
    <motion.div
      className="skills-container"
      id="skills"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      {/* SKILLS CONTENT SECTION */}
      <div className="skills-content" style={{ zIndex: 1 }}>

        {/* Heading  */}
        <motion.div
          variants={fadeIn("down", "tween", 0.1, 0.36)}
          style={{ width: "100%" }}
        >
          <SectionHeading firstHeading="Technologies I Use" secondHeading="Skills" />
        </motion.div>

        {/* CONTENT */}
        {!isMobile && <div className="content-playground">
          <SkillsPlayground />
        </div>}

        {isMobile && <div className="content-marquee">
          <MarqueeWrapper direction="left">
            <SkillsMarquee />
          </MarqueeWrapper>

          <MarqueeWrapper direction="right">
            <SkillsMarquee />
          </MarqueeWrapper>
        </div>
        }
      </div>

    </motion.div>
  )
}

export default Skills
