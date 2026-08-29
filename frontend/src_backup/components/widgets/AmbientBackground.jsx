import React, { useEffect, useRef } from 'react';

const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let width, height;
    let stars = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const initStars = () => {
      stars = [];
      for (let i = 0; i < 150; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.2 + 0.1,
          opacity: Math.random() * 0.5 + 0.1,
          pulse: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.05 + 0.01,
          color: Math.random() > 0.8 ? 'rgba(0, 210, 255,' : 'rgba(255, 255, 255,'
        });
      }
    };

    const drawGrid = () => {
      const gridSize = 40;
      ctx.strokeStyle = 'rgba(0, 85, 255, 0.03)';
      ctx.lineWidth = 1;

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
    };

    const drawStars = () => {
      stars.forEach(s => {
        s.y -= s.speed;
        s.pulse += 0.01;
        if (s.y < 0) { s.y = height; s.x = Math.random() * width; }
        
        const flicker = (Math.sin(s.pulse) + 1) / 2;
        const alpha = s.opacity * (0.3 + flicker * 0.7);
        
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${alpha})`;
        
        if (s.size > 0.8) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = s.color.replace('rgba', 'rgb').replace(',','');
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const drawNebula = () => {
      const cx = width / 2;
      const cy = height / 2;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, height * 0.7);
      grad.addColorStop(0, 'rgba(0, 210, 255, 0.06)');
      grad.addColorStop(0.3, 'rgba(0, 85, 255, 0.03)');
      grad.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(cx, 0, 0, cx, 0, width * 0.6);
      grad2.addColorStop(0, 'rgba(138, 43, 226, 0.04)');
      grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);
    };

    const animate = () => {
      // Pure Black background
      ctx.fillStyle = '#000000'; 
      ctx.fillRect(0, 0, width, height);
      
      drawNebula();
      drawGrid();
      drawStars();
      
      animId = requestAnimationFrame(animate);
    };

    resize();
    initStars();
    animate();
    
    window.addEventListener('resize', () => { resize(); initStars(); });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 bg-black pointer-events-none overflow-hidden flex items-center justify-center">
      
      {/* ── GIANT BACKGROUND EARTH ── */}
      <img 
        src="/earth.png" 
        alt="Background Earth"
        className="absolute min-w-[120vw] min-h-[120vh] object-cover opacity-20 mix-blend-screen animate-[spin-slow_120s_linear_infinite]"
        style={{ filter: 'hue-rotate(-5deg) saturate(1.1) contrast(1.1) blur(3px)' }}
      />
      
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full" />
    </div>
  );
};

export default AmbientBackground;
