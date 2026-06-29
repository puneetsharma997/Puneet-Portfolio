import "./projects.scss"
import { fadeIn } from "../../utils/motion.js";
import SectionHeading from "../../components/common-comps/SectionHeading/SectionHeading.jsx";
import { projects } from "../../utils/constants.js";
import { motion } from "framer-motion";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard.jsx";
import TinderCard from "react-tinder-card";
import React, { useMemo, useState } from "react";
import GSAPMagnetic from "../../utils/GSAPMagnetic.jsx";
import { UilPrevious, UilSync, UilStepForward } from "@iconscout/react-unicons";
import CustomButton from "../../components/common-comps/Button/CustomButton.jsx";
import useWindowDimensions from "../../hooks/useWindowDimensions.js";

const reversedProjects = [...projects].reverse();

const Projects = () => {
  // custom hook
  const { isMobile, width } = useWindowDimensions();

  // To track current active card
  const [currentIndex, setCurrentIndex] = useState(reversedProjects.length - 1);

  // common button styles
  const swipeBtnStyle = {
    height: "2.4rem",
    gap: "0.3rem",
    ...(isMobile && width > 400 ? { width: "6rem" } : {})
  }

  // to swipe cards using buttons
  const childRefs = useMemo(
    () =>
      Array(reversedProjects.length)
        .fill(0)
        .map(() => React.createRef()),
    []
  );

  // function to update current index
  const updateCurrentIndex = (val) => {
    setCurrentIndex(val);
  };

  // function to trigger swipe cards
  const swipe = async () => {
    const dir = Math.random() < 0.5 ? "left" : "right";
    if (currentIndex > 0) {
      await childRefs[currentIndex].current.swipe(dir);
    }
  };

  // function to bring back swiped card
  const goBack = async () => {
    const newIndex = currentIndex + 1;

    if (newIndex < reversedProjects.length) {
      await childRefs[newIndex].current.restoreCard();
      updateCurrentIndex(newIndex);
    }
  };

  // Jab user manually ya button se swipe kare
  const swiped = (direction, projectTitle, index) => {
    if (index > 0) {
      updateCurrentIndex(index - 1);
    }
  };

  // function to restore all the swiped cards together
  const restoreAllCards = async () => {
    const restorePromises = [];
    for (let i = currentIndex + 1; i < reversedProjects.length; i++) {
      restorePromises.push(childRefs[i].current.restoreCard());
    }

    await Promise.all(restorePromises);
    updateCurrentIndex(reversedProjects.length - 1);
  };

  return (
    <div
      className="projects-container"
      id="projects"
    >
      {/* Heading  */}
      <motion.div
        variants={fadeIn("down", "tween", 0.1, 0.36)}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: false,
          amount: 0.25
        }}
        className="header"
      >
        <SectionHeading firstHeading="Things I've Built" secondHeading="Projects" />
      </motion.div>

      {/* Content Section */}
      <div className="projects-content">
        <div className="project-list">
          {reversedProjects.map((proj, index) => {
            return (
              <TinderCard
                ref={childRefs[index]}
                key={proj.title}
                className="tinder-card"
                onSwipe={(dir) => swiped(dir, proj.title, index)}
                preventSwipe={index === 0 ? ["left", "right", "up", "down"] : ["up", "down"]}
                swipeRequirementType="position"
              >
                <div
                  className="card-content-wrapper"
                  style={{ pointerEvents: index > currentIndex ? "none" : "auto" }}
                >
                  <ProjectCard item={proj} isActive={index === currentIndex} />
                </div>
              </TinderCard>
            );
          })}
        </div>

        {/* Swipe Buttons */}
        <div className="swipe-buttons">
          <GSAPMagnetic>
            <CustomButton
              text={isMobile && width <= 400 ? null : "Prev"}
              onClick={() => goBack()}
              iconPosition="left" icon={<UilPrevious size={isMobile ? 20 : 24} />}
              disabled={currentIndex === reversedProjects.length - 1}
              style={swipeBtnStyle}
              className="prev-btn"
            />
          </GSAPMagnetic>

          <GSAPMagnetic>
            <CustomButton
              title="Restore All"
              onClick={() => restoreAllCards()}
              iconPosition="left" icon={<UilSync size={isMobile ? 20 : 24} />}
              disabled={currentIndex === reversedProjects.length - 1}
              style={{ height: '2.4rem' }}
              className="restore-btn"
            />
          </GSAPMagnetic>

          <GSAPMagnetic>
            <CustomButton
              text={isMobile && width <= 400 ? null : "Next"}
              onClick={() => swipe()}
              iconPosition="right" icon={<UilStepForward size={isMobile ? 20 : 24} />}
              disabled={currentIndex === 0}
              style={swipeBtnStyle}
              className="next-btn"
            />
          </GSAPMagnetic>
        </div>

      </div>
    </div>
  )
}

export default Projects
