import React, { useState } from "react";
import { 
  Play, Pause, SkipForward, SkipBack, 
  Volume2, Repeat, Shuffle, ListMusic, 
  Mic2, Maximize2, Heart
} from "lucide-react";
import { useApp } from "./Layout";
import * as Slider from "@radix-ui/react-slider";

export function Player() {
  const { currentTrack, isPlaying, setIsPlaying } = useApp();
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState(80);
  const [isLiked, setIsLiked] = useState(false);

  if (!currentTrack) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const currentTime = (progress / 100) * currentTrack.duration;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black border-t border-white/5 px-4 flex items-center justify-between z-[60]">
      {/* Current Info */}
      <div className="flex items-center gap-4 w-[30%] min-w-[180px]">
        <div className="relative group overflow-hidden rounded-[4px] w-14 h-14 shadow-lg flex-shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden">
          <h4 className="font-bold text-sm text-white truncate hover:underline cursor-pointer">{currentTrack.title}</h4>
          <p className="text-[11px] text-[#b3b3b3] truncate hover:text-white hover:underline cursor-pointer">{currentTrack.artist}</p>
        </div>
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className={`ml-2 transition-colors ${isLiked ? 'text-[#1ed760]' : 'text-[#b3b3b3] hover:text-white'}`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-[600px]">
        <div className="flex items-center gap-6">
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Shuffle className="w-5 h-5" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Repeat className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full group">
          <span className="text-[11px] text-[#b3b3b3] w-10 text-right">{formatTime(currentTime)}</span>
          <Slider.Root 
            className="relative flex items-center select-none touch-none w-full h-5"
            value={[progress]}
            max={100}
            step={0.1}
            onValueChange={([val]) => setProgress(val)}
          >
            <Slider.Track className="bg-[#4d4d4d] relative grow h-1 rounded-full overflow-hidden">
              <Slider.Range className="absolute bg-white group-hover:bg-[#1ed760] h-full rounded-full" />
            </Slider.Track>
            <Slider.Thumb className="hidden group-hover:block w-3 h-3 bg-white rounded-full shadow-lg focus:outline-none" />
          </Slider.Root>
          <span className="text-[11px] text-[#b3b3b3] w-10">{formatTime(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-3 w-[30%] min-w-[180px]">
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Mic2 className="w-4 h-4" />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <ListMusic className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 w-24 group">
          <Volume2 className="w-4 h-4 text-[#b3b3b3] group-hover:text-white" />
          <Slider.Root 
            className="relative flex items-center select-none touch-none w-full h-5"
            value={[volume]}
            max={100}
            step={1}
            onValueChange={([val]) => setVolume(val)}
          >
            <Slider.Track className="bg-[#4d4d4d] relative grow h-1 rounded-full overflow-hidden">
              <Slider.Range className="absolute bg-white group-hover:bg-[#1ed760] h-full rounded-full" />
            </Slider.Track>
            <Slider.Thumb className="hidden group-hover:block w-2.5 h-2.5 bg-white rounded-full shadow-sm focus:outline-none" />
          </Slider.Root>
        </div>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
