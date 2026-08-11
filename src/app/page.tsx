"use client";

import { useEffect, useState } from "react";

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export default function Home() {
  const [seconds, setSeconds] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [completedFocus, setCompletedFocus] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);

          if (mode === "focus") {
            setCompletedFocus(true);
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  function switchMode(newMode: "focus" | "break") {
    setMode(newMode);
    setIsRunning(false);

    if (newMode === "focus") {
      setSeconds(FOCUS_TIME);
      setCompletedFocus(false);
    } else {
      setSeconds(BREAK_TIME);
    }
  }

  function resetTimer() {
    setIsRunning(false);
    setCompletedFocus(false);
    setSeconds(mode === "focus" ? FOCUS_TIME : BREAK_TIME);
  }

  function getPuppy() {
    if (completedFocus) return "🥳🐶";

    if (mode === "break") return "🐶🦴";

    if (isRunning) return "🐕";

    return "😴🐶";
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-amber-50">
      <h1 className="text-5xl font-bold mb-4">🐶 Puppy Timer</h1>

      <div className="text-8xl mb-4">{getPuppy()}</div>

      <p className="text-gray-600 mb-6">
        {completedFocus
          ? "You did it! Your puppy is proud of you!"
          : mode === "focus"
          ? "Stay focused. Your puppy is waiting."
          : "Good puppy! Take a little break."}
      </p>

      <div className="flex gap-3 mb-8">
        <button
          onClick={() => switchMode("focus")}
          className="px-5 py-2 rounded-xl bg-blue-600 text-white"
        >
          Focus
        </button>

        <button
          onClick={() => switchMode("break")}
          className="px-5 py-2 rounded-xl bg-pink-500 text-white"
        >
          Break
        </button>
      </div>

      <div className="text-7xl font-bold mb-8">
        {minutes}:{remainingSeconds.toString().padStart(2, "0")}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setIsRunning(true)}
          className="px-6 py-3 bg-green-600 text-white rounded-xl"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="px-6 py-3 bg-yellow-500 text-white rounded-xl"
        >
          Pause
        </button>

        <button
          onClick={resetTimer}
          className="px-6 py-3 bg-gray-700 text-white rounded-xl"
        >
          Reset
        </button>
      </div>
    </main>
  );
}