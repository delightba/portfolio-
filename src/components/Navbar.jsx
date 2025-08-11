// src/components/Hero.jsx
import { useEffect, useState } from "react";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "TAMAL SEN"; // Change to your name

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 150); // typing speed
    return () => clearInterval(typing);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{
        backgroundImage: `url('/bg.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 text-white">
        <h1 className="text-xl font-semibold">
          <span className="text-cyan-400">Agboola Samuel</span>
          <span className="text-cyan-400">._</span>
        </h1>
        <div className="flex space-x-6 text-sm">
          {["home", "expertise", "work", "experience", "contact"].map(
            (link, index) => (
              <span key={link} className="flex items-center">
                {index !== 0 && <span className="mx-2">//</span>}
                <a
                  href={`#${link}`}
                  className="uppercase tracking-wide hover:text-cyan-400 transition"
                >
                  {link}
                </a>
              </span>
            )
          )}
        </div>
      </nav>

      {/* Hero Text */}
      <div className="flex-grow flex flex-col justify-center items-center text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider">
          {displayedText}
          <span className="animate-pulse">|</span>
        </h1>
        <p className="mt-4 text-sm md:text-lg tracking-widest">
          SOFTWARE ENGINEER, FRONT END & APP DEVELOPER.
        </p>
      </div>
    </div>
  );
}
