import React from "react";
import { User, Bell, Shield, Palette, Volume2, Cpu, ChevronRight, LogOut, ExternalLink } from "lucide-react";

export function Settings() {
  const sections = [
    { name: "个人资料", icon: User, desc: "管理你的头像、昵称和账号绑定" },
    { name: "AI 设置", icon: Cpu, desc: "调整小嘴的人格、语气和回复频率" },
    { name: "音频选项", icon: Volume2, desc: "输出设备、均衡器和 TTS 语速" },
    { name: "界面外观", icon: Palette, desc: "深色模式、主题色和毛玻璃强度" },
    { name: "通知提醒", icon: Bell, desc: "播报提醒、系统推送和更新提示" },
    { name: "隐私安全", icon: Shield, desc: "本地缓存、日志记录和隐私模式" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-10">
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-white tracking-tighter">应用设置</h2>
        <p className="text-[#b3b3b3] font-bold text-sm">RadioMeow v1.2.0 • Stable</p>
      </div>
      
      <div className="space-y-1 bg-[#181818] rounded-xl overflow-hidden shadow-2xl border border-white/5">
        {sections.map((section, i) => (
          <div 
            key={section.name} 
            className={`flex items-center justify-between p-5 hover:bg-white/5 transition-colors cursor-pointer group ${i !== sections.length - 1 ? 'border-b border-white/5' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#282828] flex items-center justify-center text-[#b3b3b3] group-hover:text-white transition-colors">
                <section.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">{section.name}</h3>
                <p className="text-xs text-[#b3b3b3] mt-0.5">{section.desc}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#b3b3b3] group-hover:text-white transition-colors" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Account Summary Card */}
        <div className="p-8 rounded-2xl bg-[#181818] border border-white/5 space-y-6">
          <h3 className="text-xl font-bold text-white">当前账号</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1ed760] to-[#1db954] flex items-center justify-center text-black font-black text-2xl">
              N
            </div>
            <div>
              <p className="text-lg font-bold text-white">Nekonya_Lover_01</p>
              <p className="text-sm text-[#b3b3b3]">Premium 喵会员</p>
            </div>
          </div>
          <button className="w-full py-3 rounded-full border border-[#7c7c7c] text-sm font-bold text-white uppercase tracking-[1.4px] hover:border-white transition-all flex items-center justify-center gap-2">
            修改个人资料 <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* AI Stats Card */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1ed760]/10 to-transparent border border-[#1ed760]/20 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1ed760]" /> AI 小贴士
          </h3>
          <p className="text-sm text-[#b3b3b3] leading-relaxed">
            小嘴已经为您学习了 <strong>42</strong> 种不同的情绪反应。您可以在「AI 设置」中启用 "毒舌模式" 以获得更真实的互动体验喵！
          </p>
          <div className="pt-2">
             <div className="flex justify-between text-xs font-bold text-white mb-2 uppercase tracking-wider">
               <span>亲密度进度</span>
               <span>LV. 15</span>
             </div>
             <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#1ed760] w-[65%] rounded-full shadow-[0_0_10px_#1ed760]"></div>
             </div>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex items-center justify-between">
         <div className="flex items-center gap-8">
            <button className="text-xs font-bold text-[#b3b3b3] hover:text-white transition-colors uppercase tracking-widest">法律信息</button>
            <button className="text-xs font-bold text-[#b3b3b3] hover:text-white transition-colors uppercase tracking-widest">隐私政策</button>
            <button className="text-xs font-bold text-[#b3b3b3] hover:text-white transition-colors uppercase tracking-widest">关于</button>
         </div>
         <button className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold text-[#f3727f] hover:bg-[#f3727f]/10 transition-colors uppercase tracking-[1.4px]">
           退出登录 <LogOut className="w-4 h-4" />
         </button>
      </div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  );
}
