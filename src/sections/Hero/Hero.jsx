// Hero.jsx
import { motion, useScroll } from "framer-motion";
import CustomButton from "../../components/common-comps/Button/CustomButton";
import { fadeIn, staggerContainer, zoomIn } from "../../utils/motion";
import Resume from "./Puneet.pdf";
import { heroIcons } from "../../utils/constants";
import "./hero.scss";
import { UilImport } from "@iconscout/react-unicons";
import AnimatedTextLink from "../../components/common-comps/AnimatedTextLink/AnimatedTextLink";
import VectorSvg from "../../components/ui/vectorSvg/vectorSvg";
import BlurBlob from "../../components/common-comps/BlurBlob/BlurBlob";
import { handleScrollToSection } from "../../utils/scroll";
import { useRef } from "react";
import { SlideParallex } from "../../components/common-comps/SlideParallex";
import GSAPMagnetic from "../../utils/GSAPMagnetic";
import confetti from "canvas-confetti";
import useWindowDimensions from "../../hooks/useWindowDimensions";

const Hero = () => {
  // custom hook
  const { isMobile, width } = useWindowDimensions();

  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start']
  })

  // function to give high five
  const handleHighFive = (e) => {
    const clapSound = new Audio("/clap.mp3");
    clapSound.currentTime = 0;
    clapSound.volume = 0.6;
    clapSound.play().catch(err => console.log("Audio play blocked by browser: ", err));

    // 2. Trigger Confetti
    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + (rect.width / 2)) / window.innerWidth;
    const y = (rect.top + (rect.height / 2)) / window.innerHeight;

    confetti({
      origin: { x, y },
      zIndex: 100,
      particleCount: 15,
      spread: 60,
      scalar: 1,
      shapes: ['circle', 'square'],
      startVelocity: 20,
    });
  };

  return (
    <motion.section
      className="hero-container"
      id="home"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      ref={container}
    >
      {/* HERO LEFT SECTION */}
      <div className="hero-left">

        {/* Colorful Blur Background Effects */}
        <div className="blur-container">
          <SlideParallex direction="left" progress={scrollYProgress} moveAmount={900}>
            <BlurBlob className="hero-left-blur" top="-90%" left="10%" />
          </SlideParallex>
        </div>

        {/* Hero name section */}
        <div className="hero-content">
          <motion.span
            className="greeting"
            variants={fadeIn("down", "tween", 0.3, 0.36)}
          >
            Hy, I Am{" "}
            <span className="wave-emoji" role="img" aria-label="wave" onClick={handleHighFive}>
              🤚
            </span>
          </motion.span>

          <motion.div className="typewriter-name" variants={fadeIn("down", "tween", 0.46, 0.36)}>
            <span className="name-text">Puneet Sharma</span>
          </motion.div>

          <motion.span className="designation" variants={fadeIn("down", "tween", 0.6, 0.36)}>
            Senior Engineer II (Frontend)
          </motion.span>
        </div>

        {/* Download CV Button */}
        <motion.div className="cta-wrapper" variants={fadeIn("down", "tween", 0.8, 0.36)}>
          {isMobile && width <= 500 ?
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-download-link"
            >
              <CustomButton
                text="Resume"
                iconPosition="left" icon={<UilImport size={16} />}
                style={{ height: "2.8rem", fontSize: "0.93rem" }}
                className="resume-btn"
              />
            </a>
            :
            <GSAPMagnetic>
              <a
                href={Resume}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-download-link"
              >
                <CustomButton
                  text="Resume"
                  iconPosition="left" icon={<UilImport size={16} />}
                  style={{ height: "2.8rem", fontSize: "0.93rem" }}
                  className="resume-btn"
                />
              </a>
            </GSAPMagnetic>
          }
          <AnimatedTextLink
            text={"Get in touch ➜"}
            className="get-in-touch"
            fontSize="1.1rem"
            fontWeight={500}
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("contact");
            }}
          />
        </motion.div>
      </div>

      {/* HERO RIGHT SECTION */}
      <div className="hero-right">

        {/* Main Character  */}
        <motion.div
          className="character-wrapper"
          variants={zoomIn(0.1, 0.8)}
        >
          <VectorSvg className="vector-orange" />
          <img
            className="character-img"
            src={heroIcons.heroCharacter}
            alt="Puneet Sharma character"
          />
        </motion.div>

        {/* Colorful Blur Background Effects */}
        <div className="blur-container">
          <BlurBlob className="hero-blur1" top="-20%" left="60%" />

          <SlideParallex direction="left" progress={scrollYProgress} moveAmount={500}>
            <BlurBlob className="hero-blur2" top="55%" left="-24%" />
          </SlideParallex>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;