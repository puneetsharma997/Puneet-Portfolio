import { useRef, useState } from "react";
import { Squash as Hamburger } from "hamburger-react";
import clsx from "clsx";
import "./mobileMenu.scss";
import ThemeToggle from "../../common-comps/ThemeToggle/ThemeToggle";
import CustomButton from "../../common-comps/Button/CustomButton";
import { navbarLinks } from "../../../utils/constants"
import useGsapReveal from "../../../hooks/useGsapReveal";


const MobileMenu = ({ activeSection, handleScrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  // component ke andar, useState ke neeche
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const hamburgerRef = useRef(null);

  useGsapReveal(isOpen, overlayRef, contentRef, hamburgerRef);

  return (
    <div className={clsx("mobile-menu", isOpen && "mobile-menu-open")}>

      {/* HAMBURGER */}
      <div className="mobile-menu-trigger" ref={hamburgerRef}>
        <Hamburger
          toggled={isOpen}
          toggle={setIsOpen}
          size={24}
          rounded
          label="Show menu"
        />
      </div>

      {/* FULLSCREEN OVERLAY */}
      <div className={clsx(
        "mobile-menu-overlay",
        isOpen && "mobile-menu-overlay-open"
      )}
      ref={overlayRef}
      >

        {/* CENTER CONTENT */}
        <div className="mobile-menu-content" ref={contentRef}>
          <p className="mobile-menu-logo"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("home");
              setIsOpen(false);
            }}
          >
            {'< Puneet Sharma />'}
          </p>

          <nav className="mobile-menu-links">
            {navbarLinks.map((item) => (
              <div key={item.id}>
                <a
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSection(item.target);
                    setIsOpen(false);
                  }}
                  className={clsx(
                    "mobile-menu-link",
                    activeSection === item.target && "mobile-active-link"
                  )}
                >
                  <p>{item.label}</p>
                </a>
              </div>
            ))}
          </nav>

          <div className="mobile-menu-actions">
            <ThemeToggle />

            <CustomButton
              text="Contact"
              style={{
                width: "8rem",
                fontSize: "1rem",
              }}
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection("contact");
                setIsOpen(false);
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default MobileMenu;