import { motion } from "framer-motion";
import clsx from "clsx";
import "./navbar.scss";
import AnimatedTextLink from "../../common-comps/AnimatedTextLink/AnimatedTextLink";
import { navbarLinks } from "../../../utils/constants";
import { navbarMotionSettings } from "../../../utils/motion";
import ThemeToggle from "../../common-comps/ThemeToggle/ThemeToggle";
import CustomButton from "../../common-comps/Button/CustomButton";
import useScrollSpy from "../../../hooks/useScrollSpy";
import MobileMenu from "../MobileMenu/MobileMenu";
import { handleScrollToSection } from "../../../utils/scroll";
import GSAPMagnetic from "../../../utils/GSAPMagnetic";

const Navbar = () => {
  const activeSection = useScrollSpy();

  return (
    <header className="navbar">
      <div className="infinite-animate" />

      <motion.div
        className="navbar-container"
        variants={navbarMotionSettings}
        initial="hidden"
        animate="show"
      >
        {/* LEFT */}
        <div className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            handleScrollToSection("home");
          }}
        >
          <AnimatedTextLink
            text={"< Puneet Sharma />"}
            fontSize="1.5rem"
            fontWeight={600}
          />
        </div>

        {/* CENTER */}
        <nav className="navbar-menu">
          {navbarLinks.map((item) => (
            <AnimatedTextLink
              key={item.id}
              text={item.label}
              href={`#${item.target}`}
              fontSize="1.24rem"
              fontWeight={400}
              className={
                clsx("navbar-link", activeSection === item.target && "active-link"
                )}
              onClick={(event) => {
                event.preventDefault();
                handleScrollToSection(item.target);
              }}
            />
          )
          )}
        </nav>

        {/* RIGHT */}
        <div className="navbar-actions">
          <ThemeToggle />

          <GSAPMagnetic>
            <CustomButton
              text="Contact"
              onClick={(event) => {
                event.preventDefault();
                handleScrollToSection("contact");
              }}
              style={{ width: "7rem", fontSize: "1rem" }}
            />
          </GSAPMagnetic>
        </div>

        <MobileMenu
          activeSection={activeSection}
          handleScrollToSection={
            handleScrollToSection
          }
        />
      </motion.div>

    </header>
  );
};

export default Navbar;