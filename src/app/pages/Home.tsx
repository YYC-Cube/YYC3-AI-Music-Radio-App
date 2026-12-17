import React from "react";
import { useApp } from "../components/Layout";
import { Play, Heart, MoreHorizontal, Clock3 } from "lucide-react";
import { motion } from "motion/react";

const RECOMMENDATIONS = [
  { id: "3", title: "Sakura Dreams", artist: "Yume", cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: "4", title: "Neon City", artist: "SynthCat", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: "5", title: "Soft Rain", artist: "Pitter Patter", cover: "https://images.unsplash.com/photo-1515552726022-b7800d3e755d?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: "6", title: "Digital Love", artist: "Binary Kitty", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: "7", title: "Catnap", artist: "Lo-Fi Purr", cover: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: "8", title: "Morning Milk", artist: "Kawaii Beats", cover: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=400&h=400&auto=format&fit=crop" },
];

export function Home() {
  const { setCurrentTrack, setIsPlaying } = useApp();

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Dynamic Header - Spotify Playlist Style */}
      <section className="relative flex items-end gap-6 p-8 rounded-xl bg-gradient-to-b from-[#535353] to-[#121212]/50 mb-4">
        <div className="w-48 h-48 sm:w-60 sm:h-60 shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex-shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1527750278604-328d40929d68?q=80&w=600&auto=format&fit=crop" 
            className="w-full h-full object-cover rounded-md"
            alt="Hero"
          />
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-white">AI 推荐频道</p>
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter">活力午后</h2>
          <div className="flex items-center gap-2 text-sm font-bold text-white mt-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white/20">
              <img src="https://images.unsplash.com/photo-1741980992295-0c0b69ba3b43?q=80&w=50&h=50&auto=format&fit=crop" alt="DJ" className="w-full h-full object-cover" />
            </div>
            <span>小嘴 (Nekonya)</span>
            <span className="text-[#b3b3b3]">• 24 首歌曲, 约 1 小时 15 分钟</span>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <div className="flex items-center gap-8 px-2">
        <button 
          onClick={() => setIsPlaying(true)}
          className="w-14 h-14 rounded-full bg-[#1ed760] flex items-center justify-center text-black hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-[#1ed760]/10"
        >
          <Play className="w-6 h-6 fill-current ml-1" />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Heart className="w-8 h-8" />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <MoreHorizontal className="w-8 h-8" />
        </button>
      </div>

      {/* Grid Sections */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white tracking-tight hover:underline cursor-pointer">专为你打造</h3>
          <button className="text-xs font-bold text-[#b3b3b3] uppercase tracking-[1.4px] hover:underline">查看全部</button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {RECOMMENDATIONS.map((track) => (
            <div 
              key={track.id}
              className="p-4 bg-[#181818] hover:bg-[#282828] rounded-lg transition-all duration-300 cursor-pointer group shadow-[0_8px_8px_rgba(0,0,0,0.3)]"
              onClick={() => {
                setCurrentTrack({
                  ...track,
                  album: "Featured Collection",
                  duration: 210,
                  url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
                });
                setIsPlaying(true);
              }}
            >
              <div className="relative aspect-square rounded-md overflow-hidden mb-4 shadow-xl">
                <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#1ed760] flex items-center justify-center text-black shadow-2xl">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
              <h4 className="font-bold text-white text-sm truncate mb-1">{track.title}</h4>
              <p className="text-xs text-[#b3b3b3] truncate">{track.artist}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Track List Table - Spotify Style */}
      <div className="mt-12">
        <div className="flex items-center px-4 py-2 border-b border-white/10 text-[11px] font-bold text-[#b3b3b3] uppercase tracking-widest mb-2">
          <div className="w-10">#</div>
          <div className="flex-1">标题</div>
          <div className="w-1/4">专辑</div>
          <div className="w-20 flex justify-end px-4">
            <Clock3 className="w-4 h-4" />
          </div>
        </div>
        {[
          { id: "1", title: "Neko Rhythm", artist: "RadioMeow AI", album: "Meow Vibes Vol. 1", duration: "3:04" },
          { id: "2", title: "Midnight Purr", artist: "Lo-Fi Cat", album: "Night Dreams", duration: "3:35" },
        ].map((track, i) => (
          <div 
            key={track.id}
            className="flex items-center px-4 py-2 rounded-md hover:bg-white/10 transition-colors group cursor-pointer"
          >
            <div className="w-10 text-sm text-[#b3b3b3] group-hover:text-white">{i + 1}</div>
            <div className="flex-1 flex items-center gap-3 overflow-hidden">
               <div className="w-10 h-10 rounded bg-[#282828] flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=50&h=50&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
               </div>
               <div className="truncate">
                  <p className="text-sm font-bold text-white truncate">{track.title}</p>
                  <p className="text-xs text-[#b3b3b3] group-hover:text-white truncate">{track.artist}</p>
               </div>
            </div>
            <div className="w-1/4 text-sm text-[#b3b3b3] group-hover:text-white truncate">{track.album}</div>
            <div className="w-20 flex justify-end px-4 text-xs text-[#b3b3b3] group-hover:text-white">{track.duration}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
