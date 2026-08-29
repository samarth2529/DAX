import React, { useEffect, useRef } from 'react';

const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let width, height;
    let particles = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.5 + 0.5,
          speedY: Math.random() * 0.5 + 0.1,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const drawGrid = () => {
      // 1. Blueprint Background Grid
      ctx.strokeStyle = 'rgba(0, 85, 255, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 30;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Larger Tech Grid
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.1)';
      ctx.lineWidth = 2;
      const largeGrid = 150;
      
      for (let x = 0; x < width; x += largeGrid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        
        // Target crosses at intersections
        for (let y = 0; y < height; y += largeGrid) {
           ctx.fillStyle = 'rgba(0, 210, 255, 0.3)';
           ctx.fillRect(x - 2, y - 2, 4, 4);
        }
      }
      for (let y = 0; y < height; y += largeGrid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const drawDataStreams = () => {
      particles.forEach(p => {
        p.y += p.speedY;
        if (p.y > height) { p.y = 0; p.x = Math.random() * width; }
        
        ctx.fillStyle = `rgba(0, 210, 255, ${p.opacity})`;
        ctx.fillRect(p.x, p.y, p.size, p.size * (Math.random() * 10 + 5));
      });
    };

    const animate = () => {
      // Very deep tech blue/black background
      ctx.fillStyle = '#00050d'; 
      ctx.fillRect(0, 0, width, height);
      
      // Vignette
      const grad = ctx.createRadialGradient(width/2, height/2, height * 0.2, width/2, height/2, width * 0.7);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
      
      drawGrid();
      drawDataStreams();
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      
      animId = requestAnimationFrame(animate);
    };

    resize();
    initParticles();
    animate();
    
    window.addEventListener('resize', () => { resize(); initParticles(); });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 bg-black pointer-events-none overflow-hidden flex items-center justify-center scanlines">
      <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full opacity-70" />
      
      {/* ── Overlay Tech Circles ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-[#0055ff]/5 rounded-full pointer-events-none animate-[spin-slow_200s_linear_infinite]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] border border-[#00d2ff]/5 rounded-full pointer-events-none animate-[spin-reverse_300s_linear_infinite]" />
      
    </div>
  );
};

export default AmbientBackground;
