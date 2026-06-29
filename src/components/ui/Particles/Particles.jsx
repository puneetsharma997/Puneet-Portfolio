import { useCallback } from "react";
import Particles from "react-particles";
import { loadFull } from "tsparticles";
import "./particles.scss";

const ParticlesComponent = ({ particlesOptions, className, id }) => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    await container;
  }, []);

  return (
    <Particles
      id={id}
      className={`particles ${className}`}
      init={particlesInit}
      loaded={particlesLoaded}
      options={particlesOptions}
    />
  );
};

export default ParticlesComponent;
