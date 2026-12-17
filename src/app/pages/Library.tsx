import React from "react";
import { Music, ListMusic, CloudDownload, History, Search, Play } from "lucide-react";

export function Library() {
  const categories = [
    { name: "已点赞的歌曲", count: 1240, icon: Music, color: "from-purple-700 to-indigo-500" },
    { name: "你的播客", count: 12, icon: ListMusic, color: "from-green-700 to-teal-500" },
    { name: "本地文件", count: 85, icon: CloudDownload, color: "from-blue-700 to-sky-500" },
    { name: "最近播放", count: 50, icon: History, color: "from-orange-700 to-red-500" },
  ];

  const playlists = [
    { id: "p1", title: "深夜学习喵", artist: "RadioMeow", cover: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&h=200&auto=format&fit=crop" },
    { id: "p2", title: "雨天专用", artist: "RadioMeow", cover: "https://images.unsplash.com/photo-1515552726022-b7800d3e755d?q=80&w=200&h=200&auto=format&fit=crop" },
    { id: "p3", title: "电音派对", artist: "RadioMeow", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&auto=format&fit=crop" },
    { id: "p4", title: "猫次元幻想", artist: "RadioMeow", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&h=200&auto=format&fit=crop" },
  ];

  return (
    <div className="space-y-10 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-bold">全部</button>
          <button className="px-4 py-2 rounded-full bg-[#1f1f1f] text-white text-sm font-bold hover:bg-[#282828] transition-colors">歌单</button>
          <button className="px-4 py-2 rounded-full bg-[#1f1f1f] text-white text-sm font-bold hover:bg-[#282828] transition-colors">专辑</button>
          <button className="px-4 py-2 rounded-full bg-[#1f1f1f] text-white text-sm font-bold hover:bg-[#282828] transition-colors">播客</button>
        </div>
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b3b3b3] group-focus-within:text-white transition-colors" />
          <input 
            type="text" 
            placeholder="搜索你的音乐库" 
            className="pl-10 pr-4 py-2 bg-[#1f1f1f] border-none rounded-full text-xs text-white placeholder-[#b3b3b3] focus:ring-1 focus:ring-white/20 transition-all outline-none w-48 md:w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div 
            key={cat.name} 
            className={`p-6 bg-gradient-to-br ${cat.color} rounded-lg shadow-lg hover:scale-[1.02] transition-transform cursor-pointer group relative overflow-hidden h-44`}
          >
            <h3 className="text-2xl font-black text-white leading-tight pr-12">{cat.name}</h3>
            <p className="text-sm font-bold text-white/80 mt-2">{cat.count} 首</p>
            <div className="absolute -bottom-4 -right-4 bg-white/10 p-6 rounded-full group-hover:scale-110 transition-transform rotate-12">
               <cat.icon className="w-16 h-16 text-white" />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-white tracking-tight">你的歌单</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {playlists.map((pl) => (
            <div 
              key={pl.id}
              className="p-4 bg-[#181818] hover:bg-[#282828] rounded-lg transition-all duration-300 cursor-pointer group shadow-[0_8px_8px_rgba(0,0,0,0.3)]"
            >
              <div className="relative aspect-square rounded-md overflow-hidden mb-4 shadow-xl">
                <img src={pl.cover} alt={pl.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#1ed760] flex items-center justify-center text-black shadow-2xl">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
              <h4 className="font-bold text-white text-sm truncate mb-1">{pl.title}</h4>
              <p className="text-xs text-[#b3b3b3] truncate">歌单 • {pl.artist}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NCM Sync - Spotify Marketing Card Style */}
      <div className="bg-[#181818] rounded-2xl p-10 flex flex-col md:flex-row items-center gap-10 border border-white/5 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ed760]/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-2xl flex-shrink-0 relative z-10">
           <img src="https://www.google.com/s2/favicons?domain=music.163.com&sz=128" alt="NCM" className="w-20 h-20 md:w-24 md:h-24" />
        </div>
        <div className="flex-1 space-y-6 relative z-10 text-center md:text-left">
          <div className="space-y-2">
            <h4 className="text-3xl md:text-5xl font-black text-white tracking-tighter">同步您的网易云音乐</h4>
            <p className="text-[#b3b3b3] text-lg max-w-2xl">
              登录网易云账号，小嘴可以更准确地学习你的音乐品味，为您打造最懂您的猫娘电台喵！
            </p>
          </div>
          <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg uppercase tracking-[2px] hover:scale-105 transition-transform active:scale-95 shadow-xl">
            立即同步
          </button>
        </div>
      </div>
    </div>
  );
}
