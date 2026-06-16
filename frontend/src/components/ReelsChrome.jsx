import React from "react";
import { Heart, MessageCircle, Repeat2, Send } from "lucide-react";

const ReelsChrome = () => {
  return (
    <>
      <div className="top-tabs font-serif-display">
        <span className="inactive">Reels</span>
        <span>Friends</span>
      </div>
      <div className="reels-rail">
        <div className="item">
          <Heart size={28} fill="white" strokeWidth={1.5} />
          <span>781K</span>
        </div>
        <div className="item">
          <MessageCircle size={28} strokeWidth={1.5} />
          <span>31.4K</span>
        </div>
        <div className="item">
          <Repeat2 size={28} strokeWidth={1.5} />
        </div>
        <div className="item">
          <Send size={28} strokeWidth={1.5} />
          <span>207K</span>
        </div>
      </div>
    </>
  );
};

export default ReelsChrome;
