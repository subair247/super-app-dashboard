import React, { useState, useEffect } from "react";

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [alarmSound] = useState(new Audio("https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg"));

  useEffect(() => {
    let interval = null;
    if (isActive && totalSeconds > 0) {
      interval = setInterval(() => {
        setTotalSeconds((prev) => prev - 1);
      }, 1000);
    } else if (totalSeconds === 0 && isActive) {
      setIsActive(false);
      clearInterval(interval);
      alarmSound.play().catch((err) => console.error(err));
    }
    return () => clearInterval(interval);
  }, [isActive, totalSeconds, alarmSound]);

  const startTimer = () => {
    alarmSound.play().then(() => {
      alarmSound.pause();
      alarmSound.currentTime = 0;
    }).catch(() => {});

    if (!isActive && totalSeconds === 0) {
      const calculated = hours * 3600 + minutes * 60 + seconds;
      setTotalSeconds(calculated);
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTotalSeconds(0);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    alarmSound.pause();
    alarmSound.currentTime = 0;
  };

  const formatDisplay = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const increment = (type, value, max) => {
    if (type === "h") setHours((p) => (p + value + max) % max);
    if (type === "m") setMinutes((p) => (p + value + max) % max);
    if (type === "s") setSeconds((p) => (p + value + max) % max);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-8 h-full text-white shadow-xl font-sans">
      <div className="flex items-center justify-center w-full md:w-1/3 aspect-square relative">
        <div className="w-40 h-40 rounded-full border-[6px] border-neutral-800 flex flex-col items-center justify-center relative">
          <div className={`${isActive && totalSeconds > 0 ? "absolute inset-0 rounded-full border-[6px] border-rose-500 animate-pulse opacity-40" : "hidden"}`} />
          <span className="text-2xl font-mono tracking-widest">
            {formatDisplay(totalSeconds)}
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-center w-full md:w-2/3 space-y-6">
        <div className="flex items-center justify-around text-center">
          <div className="flex flex-col items-center">
            <span className="text-xs text-neutral-400 uppercase tracking-widest mb-1">Hours</span>
            <button onClick={() => increment("h", 1, 24)} className="text-neutral-400 hover:text-white font-bold text-lg">▲</button>
            <span className="text-3xl font-light my-1 font-mono">{String(hours).padStart(2, "0")}</span>
            <button onClick={() => increment("h", -1, 24)} className="text-neutral-400 hover:text-white font-bold text-lg">▼</button>
          </div>
          <span className="text-2xl text-neutral-600 font-mono self-center mt-4">:</span>
          <div className="flex flex-col items-center">
            <span className="text-xs text-neutral-400 uppercase tracking-widest mb-1">Minutes</span>
            <button onClick={() => increment("m", 1, 60)} className="text-neutral-400 hover:text-white font-bold text-lg">▲</button>
            <span className="text-3xl font-light my-1 font-mono">{String(minutes).padStart(2, "0")}</span>
            <button onClick={() => increment("m", -1, 60)} className="text-neutral-400 hover:text-white font-bold text-lg">▼</button>
          </div>
          <span className="text-2xl text-neutral-600 font-mono self-center mt-4">:</span>
          <div className="flex flex-col items-center">
            <span className="text-xs text-neutral-400 uppercase tracking-widest mb-1">Seconds</span>
            <button onClick={() => increment("s", 1, 60)} className="text-neutral-400 hover:text-white font-bold text-lg">▲</button>
            <span className="text-3xl font-light my-1 font-mono">{String(seconds).padStart(2, "0")}</span>
            <button onClick={() => increment("s", -1, 60)} className="text-neutral-400 hover:text-white font-bold text-lg">▼</button>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={startTimer}
            className="flex-1 bg-rose-500 hover:bg-rose-600 font-bold py-3 rounded-full uppercase tracking-wider text-sm shadow-md transition duration-200"
          >
            {isActive ? "Pause" : "Start"}
          </button>
          <button
            onClick={resetTimer}
            className="px-6 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold py-3 rounded-full uppercase tracking-wider text-sm transition duration-200"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimerWidget;