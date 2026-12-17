import React from "react";
import { NavLink } from "react-router";
import { Home as HomeIcon, MessageSquare, Library as LibraryIcon, Settings as SettingsIcon, Radio, PlusSquare, Heart } from "lucide-react";
import { cn } from "../../lib/utils";

export function Sidebar() {
  const navItems = [
    { icon: HomeIcon, label: "首页", to: "/" },
    { icon: MessageSquare, label: "调戏小嘴", to: "/chat" },
    { icon: LibraryIcon, label: "音乐库", to: "/library" },
    { icon: SettingsIcon, label: "应用设置", to: "/settings" },
  ];

  return (
    <aside className="w-64 bg-black flex flex-col z-50 p-2 gap-2">
      {/* Primary Nav Section */}
      <div className="bg-[#121212] rounded-lg p-3">
        <div className="px-3 py-4 flex items-center gap-2 mb-2">
          <Radio className="text-[#1ed760] w-8 h-8" />
          <span className="text-white font-bold text-lg tracking-tight">RadioMeow</span>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-4 px-3 py-3 rounded-md transition-all duration-200 group",
                  isActive
                    ? "text-white"
                    : "text-[#b3b3b3] hover:text-white"
                )
              }
            >
              <item.icon className={cn("w-6 h-6", "transition-transform group-hover:scale-105")} />
              <span className="font-bold text-sm tracking-wide">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Library Section */}
      <div className="flex-1 bg-[#121212] rounded-lg p-3 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-3 py-2 mb-2">
          <div className="flex items-center gap-3 text-[#b3b3b3] hover:text-white transition-colors cursor-pointer">
            <LibraryIcon className="w-6 h-6" />
            <span className="font-bold text-sm">你的音乐库</span>
          </div>
          <button className="text-[#b3b3b3] hover:text-white hover:bg-[#1f1f1f] p-1.5 rounded-full transition-all">
            <PlusSquare className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#1f1f1f] transition-all group">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-700 to-indigo-500 rounded flex items-center justify-center shadow-lg">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white truncate">已点赞的歌曲</p>
              <p className="text-xs text-[#b3b3b3]">歌单 • 1,240 首</p>
            </div>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#1f1f1f] transition-all group">
            <div className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center overflow-hidden">
               <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=100&h=100&auto=format&fit=crop" className="w-full h-full object-cover" alt="Playlist" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white truncate">小嘴精选：City Pop</p>
              <p className="text-xs text-[#b3b3b3]">歌单 • RadioMeow</p>
            </div>
          </button>
        </div>

        {/* AI Weather Widget - Spotify Style */}
        <div className="mt-4 p-4 rounded-xl bg-[#1f1f1f] border border-white/5 shadow-inner">
          <p className="text-[10px] font-bold text-[#b3b3b3] uppercase tracking-[1.4px] mb-2">当前环境</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">晴天 24°C</span>
            <span className="text-xl">☀️</span>
          </div>
          <p className="text-[11px] text-[#b3b3b3] mt-2 italic">“适合听一些轻快的曲子喵~”</p>
        </div>
      </div>
    </aside>
  );
}
