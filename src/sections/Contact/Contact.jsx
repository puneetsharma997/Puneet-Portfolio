import "./contact.scss";
import { motion, useScroll } from "framer-motion";
import contactPerson from "../../assets/lottie/contact.json";
import DisplayLottie from "../../components/ui/DisplayLottie/DisplayLottie";
import SectionHeading from "../../components/common-comps/SectionHeading/SectionHeading.jsx";
import { fadeIn, staggerContainer } from "../../utils/motion.js";
import { socialLinks } from "../../utils/constants.js";
import CustomButton from "../../components/common-comps/Button/CustomButton.jsx";
import { UilLinkedin, UilEnvelope } from "@iconscout/react-unicons";
import AnimatedTextLink from "../../components/common-comps/AnimatedTextLink/AnimatedTextLink.jsx";
import BlurBlob from "../../components/common-comps/BlurBlob/BlurBlob.jsx";
import ShootingStars from "../../components/ui/ShootingStars/ShootingStars.jsx";
import { useRef } from "react";
import { SlideParallex } from "../../components/common-comps/SlideParallex.jsx";

const Contact = () => {

  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  })

  return (
    <motion.div
      className="contact-container"
      id="contact"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      ref={container}
    >
      {/* CONTACT LEFT SECTION */}
      <div className="contact-left">
        <motion.div
          variants={fadeIn("left", "tween", 0.1, 0.4)}
        >
          <DisplayLottie animationData={contactPerson} />
        </motion.div>
      </div>

      {/* CONTACT RIGHT SECTION */}
      <div className="contact-right" style={{ zIndex: 1 }}>

        {/* Heading  */}
        <motion.div
          variants={fadeIn("down", "tween", 0.1, 0.36)}
          style={{ width: "100%" }}
        >
          <SectionHeading firstHeading="Get in Touch" secondHeading="Contact" />
        </motion.div>

        <motion.div className="contact-content" variants={fadeIn("right", "tween", 0.1, 0.4)}>
          <div className="box">
            <ShootingStars />

            <div className="heading">
              <span className="header">Ready to Start Your Project?</span>
              <span className="sub-header">Let's discuss your frontend needs and build something amazing together. I'm available for freelance work and open to collaboration.</span>
            </div>

            <div className="buttons">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-anchor"
              >
                <CustomButton
                  text="Contact via LinkedIn"
                  iconPosition="left" icon={<UilLinkedin size={16} />}
                  className="linkedin-btn"
                />
              </a>

              <div className="mail">
                <div className="mail-icon">
                  <UilEnvelope size={20} />
                </div>

                <AnimatedTextLink
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=puneetsharma997@gmail.com&&su=Reaching%20out%20via%20your%20portfolio"
                  text={"Contact via Gmail"}
                  fontSize="1.1rem"
                  fontWeight={500}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Colorful Blur Background Effects */}
      <div className="blur-container">
        <SlideParallex direction="right" progress={scrollYProgress} moveAmount={500}>
          <BlurBlob variant="teal" top="4%" left="-20%" />
        </SlideParallex>
      </div>
    </motion.div>
  )
}

export default Contact;
