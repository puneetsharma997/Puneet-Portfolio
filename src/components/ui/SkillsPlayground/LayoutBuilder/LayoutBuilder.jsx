// src/components/ui/SkillsPlayground/layoutBuilder.js

import { getSkillBlocksRowColumns } from "../../../../utils/skillUtils";

// Ye function layout ka pura math handle karega taki main file clean rahe
export const buildPlaygroundLayout = ({
  isTablet, windowWidth, Matter, width, height, totalSkills, physWidth, physHeight,
  CATEGORY_BLOCK, CATEGORY_DEFAULT, CATEGORY_STONE, sceneRef, skillsData, piggies
}) => {

  const skillBodies = [];
  const propBodies = [];
  const propDoms = [];
  const extraConstraints = [];
  const piggy1 = piggies.piggy1
  const piggy2 = piggies.piggy2

  // Step 1: tablet ke liye wahi purana pyramid logic chalega
  if (isTablet) {
    const layout = [];
    let remaining = totalSkills;
    let currentRowCols = getSkillBlocksRowColumns(windowWidth);

    // pyramid ka structure banate hain ki kis line me kitne blocks honge
    while (remaining > 0) {

      if (currentRowCols > 2) {

        // Tapering phase jisme blocks ki ginti dhire dhire kam hoti h
        const blocksInRow = Math.min(remaining, currentRowCols);
        layout.unshift(blocksInRow);

        remaining -= blocksInRow;
        currentRowCols--;
      }
      else {

        // Agar do se jyada blocks nahi bache to unko sidha khada krte hain
        if (remaining >= 2) {
          layout.unshift(2);
          remaining -= 2;
        }
        else {
          // Akhiri bacha hua ek block sabse upar rakh dete hain
          layout.unshift(1);
          remaining -= 1;
        }
      }
    }

    const rows = layout.length;
    const startX = width / 2;
    const startY = 100;

    let skillIndex = 0;

    for (let row = 0; row < rows; row++) {
      const colsInRow = layout[row];

      for (let col = 0; col < colsInRow; col++) {
        if (skillIndex >= totalSkills) break;

        const x = startX - ((colsInRow - 1) * physWidth) / 2 + (col * physWidth);
        const y = startY + (row * physHeight);

        // ab calculation ke hisab se asli physics blocks banakar engine me daalte hain
        const body = Matter.Bodies.rectangle(x, y, physWidth, physHeight, {
          restitution: 0.05,  // bounciness
          friction: 0.5,
          density: 0.05,      // weight
          chamfer: { radius: 8 },

          // Engine ko btate hain ki ye block kis kis cheez se takrayega
          collisionFilter: {
            category: CATEGORY_BLOCK,
            mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE
          },
          plugin: { index: skillIndex }
        });

        skillBodies.push(body);
        skillIndex++;
      }
    }
  }

  // Desktop ke liye angry birds jaisa castle aur balloon structure
  else {
    const surfaceY = height - 25;
    const centerX = width * 0.66;
    const rightX = width * 0.9;

    // jo blocks lag gye unko save kr lenge taki baad me bachhue blocks ko side me rakh ske
    const placedSkillIndices = new Set();

    // specific naam se skill dhundkar lagane ka function
    const placeExactSkill = (nameString, x, y) => {
      const index = skillsData.findIndex((s, i) => s.title.toLowerCase().includes(nameString.toLowerCase()) && !placedSkillIndices.has(i));

      if (index !== -1) {
        placedSkillIndices.add(index);
        const body = Matter.Bodies.rectangle(x, y, physWidth, physHeight,
          {
            restitution: 0,
            friction: 0.8,
            density: 0.02,
            chamfer: { radius: 8 },
            collisionFilter: {
              category: CATEGORY_BLOCK,
              mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE
            },
            plugin: { index: index }
          });
        skillBodies.push(body);
        return body;
      }
      return null;
    };

    // custom text wale wooden planks banane ka function
    const createProp = (x, y, w, h, type, text = "", angle = 0) => {
      const body = Matter.Bodies.rectangle(x, y, w, h,
        {
          angle: angle,
          restitution: 0,
          friction: 0.6,
          density: 0.1,
          collisionFilter: {
            mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE
          }
        });

      const dom = document.createElement("div");
      dom.className = `structure-prop prop-${type}`;
      dom.style.width = `${w}px`;
      dom.style.height = `${h}px`;
      if (text) dom.innerText = text;

      if (sceneRef.current) sceneRef.current.appendChild(dom);

      propBodies.push(body);
      propDoms.push({ body, dom });
      return body;
    };

    // ================= BUILDING RIGHT TOWER =================
    // right side ka tower draw krte h
    placeExactSkill("eslint", rightX, surfaceY - physHeight / 2);
    createProp(rightX, surfaceY - physHeight - 7.5, 150, 18, "wood", "Tools");

    placeExactSkill("jest", rightX, surfaceY - physHeight - 15 - physHeight / 2);
    placeExactSkill("git", rightX, surfaceY - physHeight * 2 - 15 - physHeight / 2);
    placeExactSkill("github", rightX, surfaceY - physHeight * 3 - 15 - physHeight / 2);
    placeExactSkill("jira", rightX, surfaceY - physHeight * 4 - 15 - physHeight / 2);
    placeExactSkill("slack", rightX, surfaceY - physHeight * 5 - 15 - physHeight / 2);

    // ================= BUILDING CENTER CASTLE =================
    // center ki pehli row
    placeExactSkill("html", centerX - 110, surfaceY - physHeight / 2);
    placeExactSkill("css", centerX, surfaceY - physHeight / 2);
    placeExactSkill("javascript", centerX + 110, surfaceY - physHeight / 2);

    createProp(centerX, surfaceY - physHeight - 7.5, 360, 18, "wood", "Frontend Core");

    // center ki dusri row
    placeExactSkill("mui", centerX - 110, surfaceY - physHeight - 15 - physHeight / 2);
    placeExactSkill("chakra ui", centerX, surfaceY - physHeight - 15 - physHeight / 2);
    placeExactSkill("next", centerX + 110, surfaceY - physHeight - 15 - physHeight / 2);

    // center ki teesri row
    placeExactSkill("react", centerX - 110, surfaceY - physHeight * 2 - 15 - physHeight / 2);
    placeExactSkill("sass", centerX, surfaceY - physHeight * 2 - 15 - physHeight / 2);
    placeExactSkill("ant design", centerX + 110, surfaceY - physHeight * 2 - 15 - physHeight / 2);

    // ui and ux ke tede wale do planks
    createProp(centerX - 60, surfaceY - physHeight * 3 - 15 - 7.5, 170, 18, "wood", "UI //", -0.05);
    createProp(centerX + 60, surfaceY - physHeight * 3 - 15 - 7.5, 170, 18, "wood", "// UX", 0.05);

    // center ki chothi row aur uske upar ka plank
    placeExactSkill("redux", centerX - 55, surfaceY - physHeight * 3 - 30 - physHeight / 2);
    placeExactSkill("typescript", centerX + 55, surfaceY - physHeight * 3 - 30 - physHeight / 2);
    createProp(centerX, surfaceY - physHeight * 4 - 30 - 7.5, 260, 18, "wood", "Others");

    // sabse top ka node js block
    placeExactSkill("node", centerX, surfaceY - physHeight * 4 - 45 - physHeight / 2);

    // ================= BUILDING BALLOON =================
    // left side me balloon setup krte h
    const hangX = width * 0.4;
    const hangY = 70;
    const hangingSkill = placeExactSkill("python", hangX, hangY + 90);

    if (hangingSkill) {
      const string = Matter.Constraint.create({
        pointA: { x: hangX, y: hangY }, bodyB: hangingSkill,
        stiffness: 0.9, render: { visible: false }
      });
      extraConstraints.push(string);

      const balloon = document.createElement("div");
      balloon.className = "balloon-prop";
      balloon.style.left = `${hangX}px`;
      balloon.style.top = `${hangY}px`;
      if (sceneRef.current) sceneRef.current.appendChild(balloon);

      const rope = document.createElement("div");
      rope.className = "balloon-rope";
      if (sceneRef.current) sceneRef.current.appendChild(rope);
      propDoms.push({ body: hangingSkill, dom: rope, isRope: true, anchor: { x: hangX, y: hangY } });

      // Balloon ka invisible physics sensor (Taki stone ka touch detect ho sake)
      const balloonSensor = Matter.Bodies.circle(hangX, hangY - 25, 25, {
        isStatic: true,
        isSensor: true, // Iska matlab pathar iske aar-paar nikal jayega, bas collision event fire hoga
        label: 'balloon', // Is naam se hum isko takrate waqt pehchanenge
      });

      // Body banne ke BAAD usme dom aur constraint ka data manually daalenge
      balloonSensor.plugin = {
        constraintToRemove: string,
        balloonDom: balloon,
        ropeDom: rope
      };

      propBodies.push(balloonSensor);

      // Cleanup ke time memory leak na ho isliye balloon ko array me save kr liya
      propDoms.push({ body: balloonSensor, dom: balloon, isBalloon: true });
    }


    // ================= BUILDING PIGGIES =================
    // Piggy banane ka function
    const createPiggy = (x, y, imgSrc) => {
      const radius = 20; // Piggy ka size (radius)

      // Gol body taki piggies mast ludak sakein
      const body = Matter.Bodies.circle(x, y, radius, {
        restitution: 0.1, // Bounciness
        friction: 0.5,
        density: 0.05,
        collisionFilter: { mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE }
      });

      const dom = document.createElement("div");
      dom.className = "piggy-prop";
      dom.style.width = `${radius * 2}px`;
      dom.style.height = `${radius * 2}px`;
      dom.style.backgroundImage = `url(${imgSrc})`;

      if (sceneRef.current) sceneRef.current.appendChild(dom);

      propBodies.push(body);
      propDoms.push({ body, dom });
    };

    createPiggy(centerX - 80, surfaceY - physHeight * 4 - 45 - physHeight / 2, piggy1);
    createPiggy(rightX, surfaceY - physHeight * 6 - 15 - physHeight / 2, piggy2);


    // agar galti se koi extra skill bach jaye to use fallback k taur pr side me rakh denge
    let overflowY = 1;
    skillsData.forEach((skill, idx) => {
      if (!placedSkillIndices.has(idx)) {
        const body = Matter.Bodies.rectangle(width * 0.95, surfaceY - (overflowY * physHeight), physWidth, physHeight, {
          restitution: 0, friction: 0.8, density: 0.05,
          collisionFilter: { category: CATEGORY_BLOCK, mask: CATEGORY_DEFAULT | CATEGORY_BLOCK | CATEGORY_STONE },
          plugin: { index: idx }
        });
        skillBodies.push(body);
        overflowY++;
      }
    });

  }

  return { skillBodies, propBodies, propDoms, extraConstraints };
};