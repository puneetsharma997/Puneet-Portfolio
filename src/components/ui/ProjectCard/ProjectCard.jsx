import CustomChips from "../../common-comps/CustomChips/CustomChips";
import ShootingStars from "../ShootingStars/ShootingStars"
import "./projectCard.scss"
import { UilGithub, UilExternalLinkAlt } from "@iconscout/react-unicons";

const ProjectCard = ({
  item, isActive
}) => {

  return (
    <div
      className="project-card"
      key={item.title}
      style={{
        boxShadow: isActive ? "var(--boxShadow)" : "none",
        border: isActive ? "1px solid var(--contactBorderColor)" : "none"
      }}
    >
      <ShootingStars />

      <div className="container">
        {/* Left Section */}
        <div className="left">
          <span className="title">{item.title}</span>
          <span className="description">{item.description}</span>

          <div className="links">
            {item.github && <a
              className="github-icon pressable"
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <UilGithub size={26} />
            </a>}

            <a
              className="demo-icon pressable"
              href={item.demo_link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <UilExternalLinkAlt size={26} />
            </a>
          </div>

          <div className="chips-wrapper">
            {item.tech.map((skill) => {
              return (
                <CustomChips key={skill} data={skill} />
              )
            })}
          </div>
        </div>

        {/* Right Section */}
        <div className="right">
          <div className="img-wrapper">
            <img
              src={item.image}
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default ProjectCard
