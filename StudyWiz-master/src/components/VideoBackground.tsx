import React from 'react';

const VideoBackground: React.FC = () => {
  return (
    <div className="video-background">
      <div className="video-overlay"></div>
      <video 
        src="/videos/background.mp4"
        autoPlay 
        muted 
        loop 
        playsInline
        className="video-element"
      />
    </div>
  );
};

export default VideoBackground; 