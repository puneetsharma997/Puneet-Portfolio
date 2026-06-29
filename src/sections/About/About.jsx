import { motion } from "framer-motion";
import codingPerson from "../../assets/lottie/codingPerson.json";
import DisplayLottie from "../../components/ui/DisplayLottie/DisplayLottie";
import ParticlesComponent from "../../components/ui/Particles/Particles.jsx";
import { heroOptions } from "../../components/ui/Particles/particlesOption.js";
import SectionHeading from "../../components/common-comps/SectionHeading/SectionHeading.jsx";
import { introduction } from "../../utils/constants.js";
import { fadeIn, staggerContainer } from "../../utils/motion.js";
import "./about.scss";
import { useState } from "react";

const wordsArray = ["world", "bugs", "weekends", "sleep", "free time", "peace", "sunlight" ]

const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleChangeIndex = () => {
    if (currentIndex < wordsArray.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
    else {
      setCurrentIndex(0);
    }
  }

  return (
    <motion.div
      className="about-container"
      id="about"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      {/* ABOUT LEFT SECTION */}
      <div className="about-left">
        <motion.div
          variants={fadeIn("left", "tween", 0.1, 0.4)}
        >
          <DisplayLottie animationData={codingPerson} />
        </motion.div>
      </div>

      {/* ABOUT RIGHT SECTION */}
      <div className="about-right" style={{ zIndex: 1 }}>

        {/* Heading  */}
        <motion.div
          variants={fadeIn("down", "tween", 0.1, 0.36)}
          style={{ width: "100%" }}
        >
          <SectionHeading firstHeading="Introduction" secondHeading="About Me" />
        </motion.div>

        <div className="intro-text">
          <motion.span
            variants={fadeIn("left", "tween", 0.3, 0.36)}
            className="hello-there-word"
            onClick={handleChangeIndex}
            style={{ cursor: 'pointer' }}
          >
            there
          </motion.span>

          <motion.span variants={fadeIn("right", "tween", 0.2, 0.36)}>
            Hello{" "}
            <motion.span
              variants={fadeIn("right", "tween", 0.2, 0.36)}
              style={{ textDecoration: "line-through", cursor: 'pointer' }}
              onClick={handleChangeIndex}
            >
              {wordsArray[currentIndex]},
            </motion.span>
            👋 I'm so happy you are here :)
          </motion.span>

          <motion.span variants={fadeIn("right", "tween", 0.35, 0.36)}>
            {introduction?.text[1]}
          </motion.span>

          <motion.span variants={fadeIn("right", "tween", 0.45, 0.36)}>
            {introduction?.text[2]}
          </motion.span>

          <motion.span
            className="text-3-for-mobile"
            variants={fadeIn("right", "tween", 0.55, 0.36)}
          >
            {introduction?.text[3]}
          </motion.span>
        </div>
      </div>

      <ParticlesComponent
        particlesOptions={heroOptions}
        className="about-particles"
        id="custom_id"
      />
    </motion.div>
  );
};

export default About;
