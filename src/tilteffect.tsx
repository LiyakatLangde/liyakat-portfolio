import React, { useState } from 'react';
import tilt from './assets/tiltbg2.jpg';

const TiltEffect: React.FC = () => {
  const [transform, setTransform] = useState<string>('perspective(800px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2; 
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(800px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center text-white">
      <div
        className="relative h-[280px] w-[80vw] max-w-[500px] p-10 rounded-xl glass-effect card-hover"
        style={{ transform, transformStyle: 'preserve-3d', transition: 'transform 150ms ease-out' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <h1 className="text-[3.4vh] m-0" style={{ transform: 'translateZ(20px)' }}></h1>
        {/* <p className="text-[1.2vh] tracking-wider opacity-60" style={{ transform: 'translateZ(20px)' }}>
          Tilt effect in React. Photo by Oliur Rahman
        </p> */}
        <div
          className="absolute inset-0 -z-10 rounded-xl"
          style={{
                backgroundImage: `url(${tilt})`,
            backgroundSize: 'cover',
            backgroundPosition: '10px -80px'
          }}
        />
      </div>
    </div>
  );
};

export default TiltEffect;


