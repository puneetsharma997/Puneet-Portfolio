import React, { useState, useEffect } from 'react';

const BlastButton = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    let animationFrameId;
    const keys = {};
    const bullets = [];
    let canShoot = true; // Ek baar me ek goli ke liye

    // --- 1. Bada Spaceship Banana ---
    const ship = document.createElement('div');
    ship.innerHTML = `
      <svg width="80" height="80" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
        <polygon points="2,25 12,18 12,32" fill="#ff3366" />
        <polygon points="12,10 48,25 12,40 20,25" fill="#1a1a24" stroke="#00e5ff" stroke-width="2" />
      </svg>
    `;
    ship.style.position = 'fixed';
    ship.style.width = '80px';
    ship.style.height = '80px';
    ship.style.zIndex = '9999999';
    ship.style.transition = 'none';
    ship.style.filter = 'drop-shadow(0 0 8px rgba(0, 229, 255, 0.6))';
    ship.className = 'game-element';
    document.body.appendChild(ship);

    let shipX = window.innerWidth / 2;
    let shipY = window.innerHeight / 2;
    let angle = -Math.PI / 2;
    let velocityX = 0;
    let velocityY = 0;

    // --- Physics: Speed Dheere Kar Di Hai ---
    const THRUST = 0.2;        // Aage badhne ki speed (Pehle se bohot kam)
    const FRICTION = 0.95;     // Rukne ka smooth effect
    const MAX_SPEED = 5;       // Top speed limit (Pehle se aadhi)
    const TURN_SPEED = 0.05;   // Ghumne ki speed (Aaram se ghumega)

    // --- 2. Fire Bullet Logic (Sirf Goli) ---
    const fireBullet = () => {
      const bullet = document.createElement('div');
      bullet.style.position = 'fixed';
      bullet.style.width = '12px'; // Goli ka size
      bullet.style.height = '12px';
      bullet.style.backgroundColor = '#ff0000'; // Red goli
      bullet.style.borderRadius = '50%'; // Gol aakar
      bullet.style.boxShadow = '0 0 10px #ff0000, 0 0 20px #ff0000'; // Glowing effect
      bullet.style.zIndex = '9999998';
      bullet.className = 'game-element';
      document.body.appendChild(bullet);

      bullets.push({
        el: bullet,
        x: shipX + Math.cos(angle) * 40, // Ship ke aage se nikle (kyunki ship bada hai)
        y: shipY + Math.sin(angle) * 40,
        vx: Math.cos(angle) * 12, // Goli ki speed
        vy: Math.sin(angle) * 12,
      });
    };

    // --- 3. Keyboard Listeners (WASD + Arrows) ---
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      // Page scroll hone se rokna
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }
      keys[key] = true;

      // Ek baar Space dabane par ek hi goli chalegi
      if (key === ' ' && canShoot) {
        fireBullet();
        canShoot = false;
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      keys[key] = false;

      // Jab spacebar chhodenge tabhi agli goli fire hone ko ready hogi
      if (key === ' ') {
        canShoot = true;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp);

    // --- Blast Particle Effect ---
    const createExplosion = (x, y) => {
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.className = 'game-element';
        spark.style.position = 'fixed';
        spark.style.width = '6px';
        spark.style.height = '6px';
        spark.style.backgroundColor = ['#ff3366', '#ff9933', '#ffd700'][Math.floor(Math.random() * 3)];
        spark.style.borderRadius = '50%';
        spark.style.zIndex = '9999999';
        document.body.appendChild(spark);

        const sparkAngle = Math.random() * Math.PI * 2;
        const sparkVelocity = Math.random() * 5 + 2;
        let sx = x;
        let sy = y;
        let opacity = 1;

        const animateSpark = () => {
          sx += Math.cos(sparkAngle) * sparkVelocity;
          sy += Math.sin(sparkAngle) * sparkVelocity;
          opacity -= 0.05;
          spark.style.left = `${sx}px`;
          spark.style.top = `${sy}px`;
          spark.style.opacity = opacity;

          if (opacity > 0) requestAnimationFrame(animateSpark);
          else spark.remove();
        };
        requestAnimationFrame(animateSpark);
      }
    };

    // --- 4. Main Game Loop ---
    const updateGame = () => {
      // Rotation (Left/Right Arrows OR A/D keys)
      if (keys['arrowleft'] || keys['a']) angle -= TURN_SPEED;
      if (keys['arrowright'] || keys['d']) angle += TURN_SPEED;

      // Thrust (Up Arrow OR W key)
      if (keys['arrowup'] || keys['w']) {
        velocityX += Math.cos(angle) * THRUST;
        velocityY += Math.sin(angle) * THRUST;
      }

      // Friction apply karna
      velocityX *= FRICTION;
      velocityY *= FRICTION;

      // Top Speed Check
      const currentSpeed = Math.sqrt(velocityX ** 2 + velocityY ** 2);
      if (currentSpeed > MAX_SPEED) {
        velocityX = (velocityX / currentSpeed) * MAX_SPEED;
        velocityY = (velocityY / currentSpeed) * MAX_SPEED;
      }

      // Position update
      shipX += velocityX;
      shipY += velocityY;

      // Screen Wrapping
      if (shipX > window.innerWidth) shipX = 0;
      if (shipX < 0) shipX = window.innerWidth;
      if (shipY > window.innerHeight) shipY = 0;
      if (shipY < 0) shipY = window.innerHeight;

      // Ship draw karna
      ship.style.left = `${shipX}px`;
      ship.style.top = `${shipY}px`;
      ship.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;

      // --- Bullet Movement & Collision ---
      for (let i = bullets.length - 1; i >= 0; i--) {
        let b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        b.el.style.left = `${b.x}px`;
        b.el.style.top = `${b.y}px`;

        if (b.x < 0 || b.x > window.innerWidth || b.y < 0 || b.y > window.innerHeight) {
          b.el.remove();
          bullets.splice(i, 1);
          continue;
        }

        // Hit Detection
        b.el.style.display = 'none';
        const hitElement = document.elementFromPoint(b.x, b.y);
        b.el.style.display = 'block';

        if (hitElement && !hitElement.classList.contains('game-element')) {

          // ✨ SMART BACKGROUND FIX ✨
          // Agar element HTML, BODY ya #root hai, ya phir screen ka 70% se zyada hissa cover karta hai (yani wrapper div hai),
          // toh usko ignore karo, blast mat karo!
          const rect = hitElement.getBoundingClientRect();
          const isHugeBackgroundDiv = (rect.width > window.innerWidth * 0.7) && (rect.height > window.innerHeight * 0.7);

          if (
            hitElement.tagName !== 'HTML' &&
            hitElement.tagName !== 'BODY' &&
            hitElement.id !== 'root' &&
            !isHugeBackgroundDiv
          ) {
            // Blast Effect call
            createExplosion(b.x, b.y);

            // Element gaya!
            hitElement.style.transition = 'all 0.3s ease-out';
            hitElement.style.transform = 'scale(0)';
            hitElement.style.opacity = '0';
            hitElement.style.pointerEvents = 'none';

            // Goli gayab
            b.el.remove();
            bullets.splice(i, 1);
          }
        }
      }

      animationFrameId = requestAnimationFrame(updateGame);
    };

    updateGame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (ship) ship.remove();
      bullets.forEach(b => b.el.remove());
    };
  }, [isPlaying]);

  const toggleGame = () => {
    if (isPlaying) {
      window.location.reload();
    } else {
      setIsPlaying(true);
    }
  };

  return (
    <button
      className="game-element"
      onClick={toggleGame}
      style={{
        padding: '12px 28px',
        backgroundColor: isPlaying ? '#28a745' : '#00e5ff',
        color: isPlaying ? '#fff' : '#111',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '900',
        fontSize: '16px',
        boxShadow: isPlaying
          ? '0 4px 15px rgba(40, 167, 69, 0.4)'
          : '0 4px 15px rgba(0, 229, 255, 0.4)',
        position: 'relative',
        zIndex: 10000000
      }}
    >
      {isPlaying ? 'Restore Systems 🔄' : 'Deploy Fighter 🚀'}
    </button>
  );
};

export default BlastButton;