// src/components/layout/Footer/Footer.jsx
import { motion } from "framer-motion";
import { UilLinkedin, UilGithub } from "@iconscout/react-unicons";
import "./footer.scss";
import { staggerContainer, zoomIn } from "../../../utils/motion";
import { socialLinks } from "../../../utils/constants";
import GSAPMagnetic from "../../../utils/GSAPMagnetic";
import useWindowDimensions from "../../../hooks/useWindowDimensions";

const Footer = () => {
  // custom hook
  const { isMobile, width } = useWindowDimensions();

  const socials = [
    {
      icon: <UilLinkedin size={isMobile && width <= 480 ? 28 : 36} />,
      href: socialLinks.linkedin, label: "LinkedIn"
    },
    {
      icon: <UilGithub size={isMobile && width <= 480 ? 28 : 36} />,
      href: socialLinks.github, label: "GitHub"
    },
  ];

  return (
    <footer className="footer">

      {/* Footer Content */}
      <motion.section className="footer-content"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="footer-heading"
        >
          Puneetsharma997@gmail.com
        </motion.span>

        <motion.div className="social-links" variants={zoomIn(0.1, 0.8)}>
          {socials.map((link) => (
            isMobile ?
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="social-link"

              >
                {link.icon}
              </a>
              :
              <GSAPMagnetic>
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"

                >
                  {link.icon}
                </a>
              </GSAPMagnetic>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="footer-credit"
        >
          Made with{" "}

          <span className="heart">
            <span>🤍</span>
          </span>{" "}

          by <span className="developer-name">Puneet Sharma</span>
        </motion.p>

      </motion.section>
    </footer>
  );
};

export default Footer;