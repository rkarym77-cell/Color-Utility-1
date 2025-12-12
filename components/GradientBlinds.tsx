import React, { useEffect, useRef } from 'react';

interface GradientBlindsProps {
  className?: string;
  gradientColors?: string[];
  [key: string]: any;
}

const GradientBlinds: React.FC<GradientBlindsProps> = ({
  className = '',
  gradientColors = ['#FF9FFC', '#5227FF'],
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let time = 0;

    const render = () => {
      if (!canvas) return;
      const { width, height } = canvas;
      
      // Update time
      time += 0.005;

      // Create animated gradient
      const x0 = width * 0.5 + Math.cos(time) * width * 0.5;
      const y0 = height * 0.5 + Math.sin(time) * height * 0.5;
      const x1 = width * 0.5 + Math.cos(time + Math.PI) * width * 0.5;
      const y1 = height * 0.5 + Math.sin(time + Math.PI) * height * 0.5;

      const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
      
      // Add color stops
      gradientColors.forEach((color, index) => {
        gradient.addColorStop(index / (gradientColors.length - 1), color);
      });

      // Fill background
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Add a subtle blind/stripe effect (Canvas 2D version)
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      
      const blindCount = 20;
      const blindHeight = height / blindCount;
      
      for(let i = 0; i < blindCount; i++) {
          // Animate opacity or position slightly
          const offset = Math.sin(time * 2 + i * 0.5) * 5;
          ctx.fillRect(0, i * blindHeight + offset, width, blindHeight * 0.5);
      }
      
      ctx.restore();

      frameId = requestAnimationFrame(render);
    };

    const resize = () => {
       const parent = canvas.parentElement;
       if (parent) {
           canvas.width = parent.clientWidth;
           canvas.height = parent.clientHeight;
       }
    };
    
    window.addEventListener('resize', resize);
    resize();
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [gradientColors]);

  return (
    <canvas 
        ref={canvasRef} 
        className={className} 
        style={{ width: '100%', height: '100%', display: 'block' }} 
    />
  );
};

export default GradientBlinds;