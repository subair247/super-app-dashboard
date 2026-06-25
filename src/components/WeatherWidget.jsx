import React, { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/weatherApi";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const apiKey = "64a00d56e404780fb9ffac9856897589";

  useEffect(() => {
    fetchCurrentWeather("Chennai", apiKey)
      .then((data) => setWeather(data))
      .catch((err) => console.error(err));

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!weather) {
    return (
      <div className="bg-blue-900 rounded-3xl p-6 h-full flex items-center justify-center text-xl">
        Loading Weather...
      </div>
    );
  }

  const formatDate = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();
    return `${month}-${day}-${year}`;
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
  };

  return (
    <div className="bg-indigo-950 rounded-3xl overflow-hidden flex flex-col h-full shadow-lg font-sans">
      <div className="bg-pink-500 text-white px-8 py-3 flex justify-between items-center font-bold text-xl tracking-wider">
        <span>{formatDate(currentTime)}</span>
        <span>{formatTime(currentTime)}</span>
      </div>
      <div className="p-6 flex flex-row items-center justify-between flex-grow gap-4">
        <div className="flex flex-col items-center justify-center w-1/3">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
            className="w-16 h-16"
          />
          <span className="text-sm font-medium capitalize text-center mt-1">
            {weather.weather[0].description}
          </span>
        </div>
        <div className="w-px bg-neutral-700 h-16" />
        <div className="flex flex-col items-start justify-center w-1/3">
          <span className="text-4xl font-light tracking-tighter">
            {Math.round(weather.main.temp)}°C
          </span>
          <span className="text-xs text-neutral-400 mt-1 flex items-center gap-1">
            <span>🌡️</span> {weather.main.pressure} mbar Pressure
          </span>
        </div>
        <div className="w-px bg-neutral-700 h-16" />
        <div className="flex flex-col justify-center text-xs text-neutral-300 space-y-2 w-1/3">
          <div className="flex items-center gap-2">
            <span>💨</span>
            <div>
              <p className="font-semibold">{weather.wind.speed} km/h</p>
              <p className="text-[10px] text-neutral-400">Wind</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>💧</span>
            <div>
              <p className="font-semibold">{weather.main.humidity}%</p>
              <p className="text-[10px] text-neutral-400">Humidity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;