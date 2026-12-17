import React, { useState, useRef, useEffect } from "react";
import { Send, Smile, Mic, Image as ImageIcon, Sparkles, MoreHorizontal, UserPlus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../components/Layout";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export function Chat() {
  const { setDJMessage } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "嗨喵！我是小嘴 (Nekonya)！今天想听点什么？或者有什么心事想跟我聊聊吗？",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "明白啦喵！这就为你去网易云找几首好听的~",
        "喵呜... 这种心情的话，听听轻柔的爵士乐会不会好一点？",
        "好主意！你真是个天才音乐家喵！",
        "那首曲子我也有收藏哦，我们果然心有灵犀喵！",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setDJMessage(randomResponse); // Update the floating bubble too
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto pb-6">
      {/* Spotify Profile Header Style */}
      <div className="flex flex-col md:flex-row items-end gap-6 mb-12 p-6 rounded-2xl bg-gradient-to-b from-[#1db954]/20 to-transparent">
        <div className="relative group">
           <div className="absolute -inset-2 bg-[#1ed760] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
           <img
            src="https://images.unsplash.com/photo-1741980992295-0c0b69ba3b43?q=80&w=300&h=300&auto=format&fit=crop"
            alt="Nekonya"
            className="relative w-48 h-48 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.5)] object-cover border-4 border-[#121212]"
          />
        </div>
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-white">Verified AI DJ</span>
            <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </div>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">小嘴 Nekonya</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">1.2M</span>
              <span className="text-sm text-[#b3b3b3]">月收听喵</span>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 rounded-full border border-[#7c7c7c] text-sm font-bold text-white uppercase tracking-[1.4px] hover:border-white hover:scale-105 transition-all">关注</button>
              <button className="p-2 rounded-full border border-[#7c7c7c] text-[#b3b3b3] hover:text-white hover:border-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col bg-[#181818] rounded-2xl border border-white/5 shadow-2xl relative">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#1f1f1f]/50">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full bg-[#1ed760] animate-pulse"></div>
             <span className="text-xs font-bold text-white uppercase tracking-wider">实时会话</span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-[#b3b3b3] hover:text-white transition-colors"><UserPlus className="w-4 h-4" /></button>
            <button className="p-2 text-[#b3b3b3] hover:text-white transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"} max-w-[80%]`}>
                  <div
                    className={`p-4 rounded-xl ${
                      msg.sender === "user"
                        ? "bg-[#1ed760] text-black font-bold"
                        : "bg-[#282828] text-white shadow-lg border border-white/5"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                  <span className="text-[10px] text-[#b3b3b3] mt-1 px-1 font-medium">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input Area - Spotify Pill Style */}
        <div className="p-6 bg-[#181818]">
          <div className="flex items-center gap-4 bg-[#282828] rounded-full p-2 pl-6 shadow-inner border border-white/5 group focus-within:ring-1 focus-within:ring-white/20 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="告诉小嘴你现在的心情喵..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-white placeholder-[#b3b3b3] outline-none"
            />
            <div className="flex items-center gap-2 pr-2">
              <button className="p-2 text-[#b3b3b3] hover:text-white transition-colors"><Smile className="w-5 h-5" /></button>
              <button className="p-2 text-[#b3b3b3] hover:text-white transition-colors"><ImageIcon className="w-5 h-5" /></button>
              <button className="p-2 text-[#b3b3b3] hover:text-white transition-colors"><Mic className="w-5 h-5" /></button>
              <button 
                onClick={handleSend}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-lg"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
