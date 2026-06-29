import "./shootingStars.scss";

// const stars = [
//   { top: "2%", left: "8%", delay: "0s", duration: "8s" },
//   { top: "0%", left: "18%", delay: "3s", duration: "10s" },
//   { top: "6%", left: "30%", delay: "5s", duration: "9s" },
//   { top: "0%", left: "45%", delay: "7s", duration: "11s" },
//   { top: "0%", left: "60%", delay: "2s", duration: "10s" },
//   { top: "0%", left: "75%", delay: "8s", duration: "9s" },
// ];

const stars = [
  // TOP ENTRY
  { top: "0%", left: "8%", delay: "0s", duration: "8s" },

  { top: "0%", left: "18%", delay: "1s", duration: "10s" },

  // LEFT ENTRY
  { top: "12%", left: "0%", delay: "2s", duration: "9s" },

  // TOP ENTRY
  { top: "0%", left: "35%", delay: "3s", duration: "11s" },

  // LEFT ENTRY
  { top: "28%", left: "0%", delay: "4s", duration: "10s" },

  // TOP ENTRY
  { top: "0%", left: "52%", delay: "5s", duration: "12s" },

  // LEFT ENTRY
  { top: "45%", left: "0%", delay: "6s", duration: "11s" },

  // TOP ENTRY
  { top: "0%", left: "68%", delay: "7s", duration: "13s" },

  // LEFT ENTRY
  { top: "65%", left: "0%", delay: "8s", duration: "10s" },

  // TOP ENTRY
  { top: "0%", left: "82%", delay: "9s", duration: "12s" },

  // LEFT ENTRY
  { top: "82%", left: "0%", delay: "10s", duration: "11s" },
];

export default function ShootingStars({
  className = "",
}) {
  return (
    <div className={`shooting-stars ${className}`}>
      {stars.map((star, index) => (
        <span
          key={index}
          className="shooting-star"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}