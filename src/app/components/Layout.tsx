import React, { useState, createContext, useContext } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Player } from "./Player";
import { motion, AnimatePresence } from "motion/react";

// Shared state for the music player and AI DJ
interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
  url: string;
}

interface AppContextType {
  currentTrack: Track | null;
  setCurrentTrack: (track: Track) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  isDJActive: boolean;
  setIsDJActive: (active: boolean) => void;
  djMessage: string;
  setDJMessage: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};

const MOCK_TRACKS: Track[] = [
  {
    id: "1",
    title: "Neko Rhythm",
    artist: "RadioMeow AI",
    album: "Meow Vibes Vol. 1",
    cover: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&h=400&auto=format&fit=crop",
    duration: 184,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
];

export function Layout() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(MOCK_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDJActive, setIsDJActive] = useState(true);
  const [djMessage, setDJMessage] = useState("你好喵！我是小嘴，欢迎来到 RadioMeow！");

  return (
    <AppContext.Provider
      value={{
        currentTrack,
        setCurrentTrack,
        isPlaying,
        setIsPlaying,
        isDJActive,
        setIsDJActive,
        djMessage,
        setDJMessage,
      }}
    >
      <div className="flex h-screen w-screen overflow-hidden bg-[#121212] text-white font-sans selection:bg-[#1ed760]/30">
        <Sidebar />

        <main className="flex-1 flex flex-col relative overflow-hidden bg-gradient-to-b from-[#1f1f1f] to-[#121212]">
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pb-32">
            <Outlet />
          </div>

          <AnimatePresence>
            {isDJActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute bottom-28 right-8 z-40"
              >
                <DJBubble message={djMessage} />
              </motion.div>
            )}
          </AnimatePresence>

          <Player />
        </main>
      </div>
    </AppContext.Provider>
  );
}

function DJBubble({ message }: { message: string }) {
  return (
    <div className="flex items-end gap-3 max-w-xs sm:max-w-md">
      <div className="bg-[#282828] border border-white/5 p-4 rounded-2xl rounded-br-none shadow-[rgba(0,0,0,0.5)_0px_8px_24px] relative group">
        <p className="text-sm text-[#b3b3b3] leading-relaxed">{message}</p>
        {/* TTS Visualizer - Spotify Green Accent */}
        <div className="absolute -top-6 right-2 flex gap-1 h-4 items-end">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: [4, 12, 4] }}
              transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
              className="w-1 bg-[#1ed760] rounded-full"
            />
          ))}
        </div>
      </div>
      <div className="relative group">
        <div className="absolute -inset-1 bg-[#1ed760] rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#1ed760]">
           <img
            src="https://images.unsplash.com/photo-1741980992295-0c0b69ba3b43?q=80&w=200&h=200&auto=format&fit=crop"
            alt="Nekonya DJ"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
