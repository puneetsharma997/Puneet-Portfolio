import "./fishingPerson.scss";
import fishingPerson from "../../../assets/lottie/fishing.json";
import DisplayLottie from "../DisplayLottie/DisplayLottie";
import { useEffect, useRef, useState } from "react";

const jokesArray = [
  "🐟 You caught a missing semicolon ;",
  "🐟 You caught an Unresolved Promise. It's still pending...",
  "🐟 You caught a 404 Fish. Wait, it doesn't actually exist.",
  "🐟 You caught a memory leak!",
  "🐟 You caught a stale React state.",
  "🐟 You caught a missing .gitignore file.",
  "🐟 You caught a 'Works on my machine' excuse.",
  "🐟 You caught a file named 'Final_v2_really_final'.",
  "🐟 You caught a missing alt attribute.",
  "🐟 You caught margin-top: -999px.",
  "🐟 You caught a 'git push --force'.",
  "🐟 You caught an unnecessary re-render.",
  "🐟 You caught a prop that was passed down 10 levels.",
  "🐟 You caught 'Window is not defined' in SSR.",
  "🐟 You caught a 1000-line God Component.",
  "🐟 You caught // eslint-disable-next-line.",
  "🐟 You caught 'undefined is not a function'.",
  "🐟 You caught a trailing comma in your JSON.",
  "🐟 You caught a Type 'any' in TypeScript.",
];

const FishingPerson = () => {
  const [showJoke, setShowJoke] = useState(false);
  const [currentJoke, setCurrentJoke] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleFishingClick = () => {
    if (showJoke) return;

    const randomIndex = Math.floor(Math.random() * jokesArray.length);
    setCurrentJoke(jokesArray[randomIndex]);
    setShowJoke(true);

    timerRef.current = setTimeout(() => {
      setShowJoke(false);
    }, 4100);
  };

  return (
    <div className="fishing-person" onClick={handleFishingClick}>
      <DisplayLottie className="lottie-fishing" animationData={fishingPerson} />

      {/* The Joke Pop-up Bubble */}
      <div className={`joke-bubble ${showJoke ? "show" : ""}`}>
        {currentJoke}
      </div>
    </div>
  )
}

export default FishingPerson;
