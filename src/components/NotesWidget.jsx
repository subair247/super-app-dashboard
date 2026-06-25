import React from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  return (
    <div className="bg-amber-300 text-neutral-900 rounded-3xl p-6 shadow-xl flex flex-col h-full font-sans">
      <h2 className="text-3xl font-bold tracking-tight mb-4">All notes</h2>
      <textarea
        className="w-full flex-grow bg-transparent border-none resize-none focus:outline-none text-base leading-relaxed overflow-y-auto font-medium placeholder-neutral-600 scrollbar-thin"
        placeholder="This is how I am going to learn MERN Stack in next 3 months."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
    </div>
  );
};

export default NotesWidget;