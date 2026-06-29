// src/components/ui/SkillsPlayground/SkillsPlayground.jsx
import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import "./skillsPlayground.scss";
import { skills } from "../../../utils/constants";
import SkillBlocks from "./SkillBlocks/SkillBlocks";
import { getSkillBlocksGapX, getSkillBlocksGapY, getSkillBlocksHeight, getSkillBlocksWidth } from "../../../utils/skillUtils";
import useWindowDimensions from "../../../hooks/useWindowDimensions";
import ParticlesComponent from "../../ui/Particles/Particles";
import { heroOptions } from "../Particles/particlesOption";
import { buildPlaygroundLayout } from "./LayoutBuilder/LayoutBuilder";
import { angryBirdsImages } from "../../../utils/constants";

const redbird = angryBirdsImages.redbird
const bluebird = angryBirdsImages.bluebird
const yellowbird = angryBirdsImages.yellowbird
const piggies = {
  piggy1: angryBirdsImages.piggy1,
  piggy2: angryBirdsImages.piggy2
}

const SkillsPlayground = () => {
  // custom hook
  const { isTablet, width: windowWidth } = useWindowDimensions();
  const sceneRef = useRef(null);
  const engineRef = useRef(null);
  const runnerRef = useRef(null);

  // Html blocks ko physics se jodne ke liye
  const blocksRef = useRef([]);

  // Slingshot ke dhaage ka reference
  const elasticRef = useRef(null);

  // Reset button click hone par scene refresh krne k liye
  const [isResetting, setIsResetting] = useState(false);

  // Ground aur invisible diwaro ki id
  const CATEGORY_DEFAULT = 0x0001;

  // Skill blocks ki id
  const CATEGORY_BLOCK = 0x0002;

  // Fekne wale pathar ki id
  const CATEGORY_STONE = 0x0004;

  useEffect(() => {
    if (!sceneRef.current) return;

    // Step 1: engine banate hain aur blocks rukne par unhe sula dete hain taki memory bache
    const engine = Matter.Engine.create({
      enableSleeping: true,
    });
    const world = engine.world;
    engineRef.current = engine;

    const width = sceneRef.current.clientWidth;
    const height = sceneRef.current.clientHeight;

    // Step 2: aisi diwarein banate hain jo dikhegi nhi par blocks ko bahar jane se rokegi
    const wallOptions = {
      isStatic: true,
      render: { visible: false },
      friction: 0.8,
    };

    const ground = Matter.Bodies.rectangle(width / 2, height + 25, width, 50, wallOptions);
    const topWall = Matter.Bodies.rectangle(width / 2, -100, width, 50, wallOptions);

    Matter.World.add(world, [ground, topWall]);

    // Step 3: mobile aur desktop ke hisab se blocks ka size aur gap set krte hain
    const cssBlockWidth = isTablet ? getSkillBlocksWidth(windowWidth) : 90;
    const cssBlockHeight = isTablet ? getSkillBlocksHeight(windowWidth) : 75;

    const gapX = isTablet ? getSkillBlocksGapX(windowWidth) : 15;
    const gapY = isTablet ? getSkillBlocksGapY(windowWidth) : 0.1;

    const physWidth = cssBlockWidth + gapX;
    const physHeight = cssBlockHeight + gapY;

    // Pura layout math function file se call ho rha h
    const { skillBodies, propBodies, propDoms, extraConstraints } = buildPlaygroundLayout({
      isTablet, windowWidth, Matter, width, height, totalSkills: skills.length,
      physWidth, physHeight, CATEGORY_BLOCK, CATEGORY_DEFAULT, CATEGORY_STONE, sceneRef, skillsData: skills, piggies
    });

    Matter.World.add(world, skillBodies);
    if (propBodies.length) Matter.World.add(world, propBodies);
    if (extraConstraints.length) Matter.World.add(world, extraConstraints);

    // Step 6: pathar ko memory me save krne k liye array aur timeout banate hain
    let currentStone, elasticConstraint, anchor;
    const allStones = [];
    let reloadTimeout;
    const burstTimeouts = [];

    // Ye function jab call hoga tab naya pathar banakar usko html me jod dega
    const spawnNewStone = () => {

      // Pathar ka physics body banaya gaya h jisme bounciness aur wazan h
      const newBody = Matter.Bodies.circle(anchor.x, anchor.y, 15, {
        label: 'stone',
        restitution: 0.9,
        density: 0.4,
        collisionFilter: {
          category: CATEGORY_STONE,
          mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE
        }
      });

      const birdImages = [redbird, yellowbird, bluebird];
      const randomBird = birdImages[Math.floor(Math.random() * birdImages.length)];

      // Javascript se div banakar html me chipka diya
      const domNode = document.createElement("div");
      domNode.className = "stone";
      domNode.style.backgroundImage = `url(${randomBird})`;

      if (sceneRef.current) {
        sceneRef.current.appendChild(domNode);
      }

      Matter.World.add(world, newBody);
      allStones.push({ body: newBody, dom: domNode });
      return newBody;
    };

    // Mobile par slingshot nahi dikhana isliye ye condition lagayi h
    if (!isTablet) {
      anchor = { x: width * 0.25, y: height - 200 };

      // Pehla pathar function call krke banaya aur dhaage se baandh diya
      currentStone = spawnNewStone();

      elasticConstraint = Matter.Constraint.create({
        pointA: anchor,
        bodyB: currentStone,
        stiffness: 0.1,
        damping: 0.03,
        length: 1,
        render: { visible: false }
      });

      Matter.World.add(world, elasticConstraint);
    }

    // Step 7: mouse se blocks aur pathar ko pakadne ki taqat add krte hain
    const mouse = Matter.Mouse.create(sceneRef.current);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Matter.World.add(world, mouseConstraint);

    // Mouse click hote hi sote hue blocks ko jaga dete hain taki gravity apna kaam kare
    Matter.Events.on(mouseConstraint, 'startdrag', () => {
      skillBodies.forEach((blockBody) => {
        Matter.Sleeping.set(blockBody, false);
      });
    });

    // Collision logic - pathar balloon se takraye toh kya hoga
    Matter.Events.on(engine, 'collisionStart', (event) => {
      event.pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair;

        // Check karte hain ki kya takkar stone aur balloon ke beech hui hai?
        if ((bodyA.label === 'balloon' && bodyB.label === 'stone') ||
          (bodyB.label === 'balloon' && bodyA.label === 'stone')) {

          const balloonBody = bodyA.label === 'balloon' ? bodyA : bodyB;

          // 1. Dhaaga (constraint) physics engine se hata do taki block neeche gir jaye
          Matter.World.remove(world, balloonBody.plugin.constraintToRemove);

          // 2. Rope ko screen se chupa do
          balloonBody.plugin.ropeDom.style.display = 'none';

          // Burst effect (blast) banane ke liye ek temporary div create krte hain
          const burst = document.createElement('div');
          burst.className = 'balloon-burst';
          burst.style.left = balloonBody.plugin.balloonDom.style.left;
          burst.style.top = balloonBody.plugin.balloonDom.style.top;
          if (sceneRef.current) sceneRef.current.appendChild(burst);

          // Balloon ko hide karne ki jagah 'popped' class de do (Jisse wo sikud kar neeche girega)
          balloonBody.plugin.balloonDom.classList.add('popped');

          // Burst effect ko 400ms baad DOM se mita do taki kachra jama na ho
          const bTimeout = setTimeout(() => {
            if (burst.parentNode) burst.parentNode.removeChild(burst);
          }, 400);

          burstTimeouts.push(bTimeout);

          // 3. Balloon ke invisible sensor ko duniya se mita do
          Matter.World.remove(world, balloonBody);
        }
      });
    });

    // eslint-disable-next-line no-unused-vars
    let isFired = false;

    // Step 8: ye main loop har frame par chalta h aur sari calculations krta h
    Matter.Events.on(engine, 'afterUpdate', () => {

      if (!isTablet && elasticConstraint && currentStone) {

        // Step 9: jab pathar khinch kar chhodte hain to usko dhaage se alag kar dete hain
        if (elasticConstraint.bodyB && mouseConstraint.mouse.button === -1 && (currentStone.position.x > anchor.x + 25 || currentStone.position.y < anchor.y - 25)) {
          elasticConstraint.bodyB = null;
          isFired = true;

          // Step 10: pathar chhodne ke thodi der baad slingshot par naya pathar load kar dete hain
          reloadTimeout = setTimeout(() => {
            if (elasticConstraint && sceneRef.current) {
              currentStone = spawnNewStone();
              elasticConstraint.bodyB = currentStone;
              isFired = false;
            }
          }, 600);
        }

        // Step 11: dhaage ki svg line ko pathar ke coordinates ke sath sath khinchte hain
        if (elasticRef.current) {
          if (elasticConstraint.bodyB) {
            elasticRef.current.setAttribute("x2", currentStone.position.x);
            elasticRef.current.setAttribute("y2", currentStone.position.y);
          } else {
            elasticRef.current.setAttribute("x2", anchor.x);
            elasticRef.current.setAttribute("y2", anchor.y);
          }
        }
      }

      // Step 12: sabhi active patharon ki position ko for loop chalakar unke div par lagate hain
      for (let i = allStones.length - 1; i >= 0; i--) {
        const s = allStones[i];

        if (s.dom) {
          s.dom.style.transform = `translate(${s.body.position.x}px, ${s.body.position.y}px) translate(-50%, -50%) rotate(${s.body.angle}rad)`;
        }

        // Agar pathar screen se bahut bahar chala jaye to usko memory aur screen se hamesha k liye mita dete hain
        if (s.body.position.y > height + 200 || s.body.position.x > width + 200 || s.body.position.x < -200) {
          Matter.World.remove(world, s.body);
          if (s.dom && s.dom.parentNode) {
            s.dom.parentNode.removeChild(s.dom);
          }
          allStones.splice(i, 1);
        }
      }

      // Step 13: same isi tarike se sabhi skill blocks ki position nikal kar unke html div par lagate hain
      skillBodies.forEach((block) => {
        const domElement = blocksRef.current[block.plugin.index];
        if (domElement) {
          domElement.style.transform = `translate(${block.position.x}px, ${block.position.y}px) translate(-50%, -50%) rotate(${block.angle}rad)`;
        }
      });

      // Castle ke extra structural props aur balloon rope ko update krte h
      propDoms.forEach((prop) => {
        if (prop.isRope) {
          const dx = prop.body.position.x - prop.anchor.x;
          const dy = prop.body.position.y - prop.anchor.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx);

          prop.dom.style.width = `${length}px`;
          prop.dom.style.transform = `translate(${prop.anchor.x}px, ${prop.anchor.y}px) rotate(${angle}rad)`;
        }
        else if (!prop.isBalloon) {
          prop.dom.style.transform = `translate(${prop.body.position.x}px, ${prop.body.position.y}px) translate(-50%, -50%) rotate(${prop.body.angle}rad)`;
        }
      });
    });

    // Step 14: engine ka runner start kar dete hain taki physics apply hona shuru ho jaye
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    runnerRef.current = runner;

    // Step 15: jab page band ho ya reset ho to purane event listeners aur engine saaf kar dete hain
    return () => {
      Matter.Runner.stop(runner);

      Matter.Events.off(mouseConstraint, 'startdrag');
      Matter.Events.off(engine, 'afterUpdate');
      Matter.Events.off(engine, 'collisionStart');

      // Timeout ko saaf kr diya taki memory leak na ho
      clearTimeout(reloadTimeout);

      burstTimeouts.forEach(clearTimeout);

      Matter.Engine.clear(engine);
      if (world) {
        Matter.World.clear(world, false);
      }
      mouseConstraint.mouse.element.removeEventListener("mousewheel", mouseConstraint.mouse.mousewheel);
      mouseConstraint.mouse.element.removeEventListener("DOMMouseScroll", mouseConstraint.mouse.mousewheel);

      // Baki bache hue sare patharon ko screen se hata dete hain
      allStones.forEach(s => {
        if (s.dom && s.dom.parentNode) {
          s.dom.parentNode.removeChild(s.dom);
        }
      });

      // Props ke elements ko memory se clean krte h
      propDoms.forEach(p => {
        if (p.dom && p.dom.parentNode) p.dom.parentNode.removeChild(p.dom);
      });

    };
  }, [isTablet, isResetting]);

  // Reset button click hone par state reverse hogi aur sab wapas se banega
  const handleReset = () => {
    setIsResetting(prev => !prev);
  };

  return (
    <div className="skills-playground-wrapper" ref={sceneRef}>

      <ParticlesComponent
        particlesOptions={heroOptions}
        className="skills-playground-particles"
        id="skills-playground-particles"
      />

      {/* Skill blocks yaha par array me map ho rhe hain */}
      {skills.map((skill, index) => (
        <SkillBlocks
          skill={skill}
          key={skill.id || index}
          ref={(el) => (blocksRef.current[index] = el)}
        />
      ))}

      <>
        {/* Slingshot ka elastic dhaaga yaha draw ho rha h */}
        {!isTablet && (
          <svg className="elastic-svg">
            <line
              ref={elasticRef}
              className="elastic-line"
              x1="25%"
              y1="calc(100% - 200px)"
              x2="25%"
              y2="calc(100% - 200px)"
            />
          </svg>
        )}

        {/* Reset button yaha par h */}
        <button className="reset-btn" onClick={handleReset}
          onPointerDown={(e) => {
            if (isTablet) {
              e.stopPropagation();
              handleReset();
            }
          }}>
          Reset
        </button>

        {/* Text for desktop */}
        {!isTablet &&
          <div className="guide-cloud-wrapper">
            <div className="guide-cloud">
              <div className="guide-text-content">
                <span>Aim your shot, watch the stack fall,</span><br />
                <span>My tech skills will impress you all.</span>
              </div>
            </div>
          </div>
        }
      </>
    </div>
  );
};

export default SkillsPlayground;