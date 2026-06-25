import React from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";

const Dashboard = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans flex flex-col justify-between">
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 flex-grow">
        <div className="md:col-span-2 xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-indigo-600 rounded-3xl p-6 flex flex-row items-center gap-6 shadow-xl">
            <div className="w-28 h-36 bg-[url('/src/assets/avatar.png')] bg-cover bg-center rounded-2xl shadow-inner border border-indigo-400" />
            <div className="flex flex-col justify-center space-y-2 flex-1 overflow-hidden">
              <h2 className="text-xl font-medium truncate">{user.name}</h2>
              <p className="text-sm text-indigo-200 truncate">{user.email}</p>
              <h1 className="text-3xl font-bold tracking-tight truncate">{user.username}</h1>
              <div className="flex flex-wrap gap-1.5 pt-2 max-h-16 overflow-y-auto scrollbar-none">
                {categories.map((cat) => (
                  <span key={cat} className="bg-indigo-500/50 border border-indigo-400/30 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:row-span-2 h-full">
            <NotesWidget />
          </div>

          <div className="w-full">
            <WeatherWidget />
          </div>

          <div className="md:col-span-2 w-full">
            <TimerWidget />
          </div>
        </div>

        <div className="h-full">
          <NewsWidget />
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          onClick={() => navigate("/movies")}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 rounded-full tracking-wide text-sm shadow-lg transition duration-200"
        >
          Browse Entertainment
        </button>
      </div>
    </div>
  );
};

export default Dashboard;