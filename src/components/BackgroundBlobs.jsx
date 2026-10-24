import React, { useEffect, useRef } from 'react';

const BackgroundBlobs = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = width <= 768 || ('ontouchstart' in window);

    // Parallax mouse offsets (smooth lerp)
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      if (isMobile || prefersReducedMotion) return;
      mouse.targetX = (e.clientX / width - 0.5) * 2;
      mouse.targetY = (e.clientY / height - 0.5) * 2;
    };

    if (!isMobile && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Star & particle counts (rich & visible, yet lightweight)
    const countDistant = prefersReducedMotion ? 70 : isMobile ? 55 : 150;
    const countMid = prefersReducedMotion ? 35 : isMobile ? 24 : 65;
    const countBright = prefersReducedMotion ? 12 : isMobile ? 8 : 20;
    const countDust = prefersReducedMotion ? 0 : isMobile ? 12 : 32;
    const countGoldTrails = prefersReducedMotion ? 0 : isMobile ? 2 : 5;

    // Palette: warm white, champagne gold, metallic gold, celestial violet
    const starColors = [
      'rgba(255, 255, 255, ',
      'rgba(245, 235, 195, ', // Champagne gold
      'rgba(225, 185, 65, ',  // Metallic gold
      'rgba(216, 180, 254, ', // Cosmic violet
    ];

    // ==========================================
    // LAYER 2: MULTI-DEPTH STARS (HIGH VISIBILITY)
    // ==========================================
    class Star {
      constructor(depth) {
        this.depth = depth; // 0 = distant, 1 = mid, 2 = foreground
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -6;

        if (this.depth === 0) {
          // Distant tiny stars (clearly visible depth layer)
          this.size = Math.random() * 0.7 + 0.5;
          this.baseAlpha = Math.random() * 0.35 + 0.42; // 0.42 - 0.77
          this.speedY = Math.random() * 0.05 + 0.02;
          this.twinkleSpeed = Math.random() * 0.02 + 0.008;
          this.colorPrefix = starColors[Math.random() > 0.75 ? 1 : 0];
          this.parallaxFactor = 8;
        } else if (this.depth === 1) {
          // Mid-ground stars (crisp and twinkling)
          this.size = Math.random() * 0.9 + 1.1;
          this.baseAlpha = Math.random() * 0.35 + 0.65; // 0.65 - 1.0
          this.speedY = Math.random() * 0.09 + 0.04;
          this.twinkleSpeed = Math.random() * 0.03 + 0.012;
          this.colorPrefix = starColors[Math.floor(Math.random() * starColors.length)];
          this.parallaxFactor = 16;
        } else {
          // Foreground bright stars with luminous cosmic lens glow & diffraction
          this.size = Math.random() * 1.3 + 1.9;
          this.baseAlpha = Math.random() * 0.15 + 0.85; // 0.85 - 1.0
          this.speedY = Math.random() * 0.14 + 0.06;
          this.twinkleSpeed = Math.random() * 0.035 + 0.015;
          this.colorPrefix = starColors[Math.random() > 0.4 ? 2 : 1]; // Gold & Champagne
          this.parallaxFactor = 28;
        }

        this.alpha = this.baseAlpha;
        this.pulse = Math.random() * Math.PI * 2;
      }

      update() {
        this.y += this.speedY;
        this.pulse += this.twinkleSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.pulse) * (this.baseAlpha * 0.35);

        if (this.y > height + 10) {
          this.reset(false);
        }
      }

      draw(c, offsetX, offsetY) {
        const renderX = this.x + offsetX * (this.parallaxFactor / 20);
        const renderY = this.y + offsetY * (this.parallaxFactor / 20);

        c.save();
        c.beginPath();
        c.arc(renderX, renderY, this.size, 0, Math.PI * 2);
        c.fillStyle = `${this.colorPrefix}${Math.max(0.1, Math.min(1, this.alpha))})`;
        c.shadowColor = `${this.colorPrefix}0.75)`;
        c.shadowBlur = this.size * 2.5;
        c.fill();

        // Prominent foreground star cosmic lens halo & diffraction spike
        if (this.depth === 2 && this.alpha > 0.65) {
          // Soft radial halo
          c.beginPath();
          c.arc(renderX, renderY, this.size * 3.5, 0, Math.PI * 2);
          c.fillStyle = `${this.colorPrefix}${(this.alpha * 0.22).toFixed(3)})`;
          c.fill();

          // Subtle cross diffraction spike
          const spikeLen = this.size * 4.2;
          c.strokeStyle = `${this.colorPrefix}${(this.alpha * 0.28).toFixed(3)})`;
          c.lineWidth = 0.65;
          c.beginPath();
          c.moveTo(renderX - spikeLen, renderY);
          c.lineTo(renderX + spikeLen, renderY);
          c.moveTo(renderX, renderY - spikeLen);
          c.lineTo(renderX, renderY + spikeLen);
          c.stroke();
        }
        c.restore();
      }
    }

    // ==========================================
    // LAYER 3: FLOATING COSMIC DUST
    // ==========================================
    class CosmicDust {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 10;
        this.size = Math.random() * 1.6 + 0.6;
        this.baseAlpha = Math.random() * 0.35 + 0.2; // 0.20 - 0.55
        this.alpha = this.baseAlpha;
        this.speedY = -(Math.random() * 0.24 + 0.08); // Drift upward
        this.driftX = (Math.random() - 0.5) * 0.16;
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = Math.random() * 0.018 + 0.006;
      }

      update() {
        this.y += this.speedY;
        this.angle += this.angleSpeed;
        this.x += Math.sin(this.angle) * 0.25 + this.driftX;

        if (this.y < -15 || this.x < -15 || this.x > width + 15) {
          this.reset(false);
        }
      }

      draw(c, offsetX, offsetY) {
        const renderX = this.x + offsetX * 0.7;
        const renderY = this.y + offsetY * 0.7;

        c.save();
        c.beginPath();
        c.arc(renderX, renderY, this.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(243, 229, 171, ${Math.max(0.05, Math.min(0.65, this.alpha))})`;
        c.shadowColor = 'rgba(212, 175, 55, 0.6)';
        c.shadowBlur = this.size * 3;
        c.fill();
        c.restore();
      }
    }

    // ==========================================
    // LAYER 3B: GOLDEN COSMIC LIGHT TRAILS
    // ==========================================
    class GoldLightTrail {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 20;
        this.length = Math.random() * 25 + 20;
        this.speedY = -(Math.random() * 0.35 + 0.15);
        this.speedX = (Math.random() - 0.5) * 0.18;
        this.alpha = Math.random() * 0.3 + 0.2;
        this.width = Math.random() * 0.8 + 0.6;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y < -30) this.reset(false);
      }

      draw(c, offsetX, offsetY) {
        const renderX = this.x + offsetX * 0.9;
        const renderY = this.y + offsetY * 0.9;

        c.save();
        const grad = c.createLinearGradient(renderX, renderY, renderX - this.speedX * this.length, renderY - this.speedY * this.length);
        grad.addColorStop(0, `rgba(243, 229, 171, ${this.alpha})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        c.beginPath();
        c.moveTo(renderX, renderY);
        c.lineTo(renderX - this.speedX * this.length, renderY - this.speedY * this.length);
        c.strokeStyle = grad;
        c.lineWidth = this.width;
        c.stroke();
        c.restore();
      }
    }

    // ==========================================
    // LAYER 4: OCCASIONAL CINEMATIC SHOOTING STAR
    // ==========================================
    class ShootingStar {
      constructor() {
        this.active = false;
        this.x = 0;
        this.y = 0;
        this.length = 0;
        this.speed = 0;
        this.angle = 0;
        this.progress = 0;
        this.color = '245, 235, 195'; // Champagne gold
      }

      spawn() {
        this.x = Math.random() * (width * 0.75) + width * 0.1;
        this.y = Math.random() * (height * 0.35);
        this.length = Math.random() * 80 + 100;
        this.speed = Math.random() * 14 + 18;
        this.angle = (Math.PI / 180) * (Math.random() * 25 + 35);
        this.dx = Math.cos(this.angle) * this.speed;
        this.dy = Math.sin(this.angle) * this.speed;
        this.maxProgress = Math.random() * 26 + 32;
        this.progress = 0;
        this.active = true;
      }

      update() {
        if (!this.active) return;
        this.x += this.dx;
        this.y += this.dy;
        this.progress += 1;

        if (this.progress >= this.maxProgress || this.x > width + 60 || this.y > height + 60) {
          this.active = false;
        }
      }

      draw(c) {
        if (!this.active) return;

        const tailX = this.x - Math.cos(this.angle) * this.length;
        const tailY = this.y - Math.sin(this.angle) * this.length;

        const lifeFraction = this.progress / this.maxProgress;
        const alpha = Math.sin(lifeFraction * Math.PI) * 0.95;

        c.save();
        const grad = c.createLinearGradient(tailX, tailY, this.x, this.y);
        grad.addColorStop(0, `rgba(${this.color}, 0)`);
        grad.addColorStop(0.65, `rgba(${this.color}, ${(alpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);

        c.beginPath();
        c.moveTo(tailX, tailY);
        c.lineTo(this.x, this.y);
        c.strokeStyle = grad;
        c.lineWidth = 1.8;
        c.lineCap = 'round';
        c.shadowColor = 'rgba(255, 255, 255, 0.85)';
        c.shadowBlur = 8;
        c.stroke();
        c.restore();
      }
    }

    // Initialize stars & particles
    const stars = [
      ...Array.from({ length: countDistant }, () => new Star(0)),
      ...Array.from({ length: countMid }, () => new Star(1)),
      ...Array.from({ length: countBright }, () => new Star(2)),
    ];

    const dustParticles = Array.from({ length: countDust }, () => new CosmicDust());
    const goldTrails = Array.from({ length: countGoldTrails }, () => new GoldLightTrail());
    const shootingStar = new ShootingStar();

    // Occasional shooting star timer (every 4.5 to 8 seconds)
    let nextShootingStarTime = performance.now() + Math.random() * 3000 + 4000;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars.forEach((s) => s.reset(true));
      dustParticles.forEach((d) => d.reset(true));
      goldTrails.forEach((g) => g.reset(true));
    };

    window.addEventListener('resize', handleResize);

    // ==========================================
    // RENDER LOOP WITH PERFORMANCE THROTTLING
    // ==========================================
    let lastTime = performance.now();
    let isTabVisible = true;

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const render = (currentTime) => {
      if (!isTabVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const delta = currentTime - lastTime;

      if (delta >= 16) {
        lastTime = currentTime;
        ctx.clearRect(0, 0, width, height);

        // Smooth mouse lerp
        mouse.x += (mouse.targetX - mouse.x) * 0.04;
        mouse.y += (mouse.targetY - mouse.y) * 0.04;

        const offsetX = mouse.x * -18;
        const offsetY = mouse.y * -18;

        // 1. Update and draw stars
        for (let i = 0; i < stars.length; i++) {
          stars[i].update();
          stars[i].draw(ctx, offsetX, offsetY);
        }

        // 2. Subtle Constellation Lines (connect close mid-ground stars)
        if (!prefersReducedMotion && !isMobile) {
          ctx.save();
          let connections = 0;
          const maxConnections = 14;

          for (let i = 0; i < stars.length && connections < maxConnections; i++) {
            if (stars[i].depth !== 1) continue;

            for (let j = i + 1; j < stars.length && connections < maxConnections; j++) {
              if (stars[j].depth !== 1) continue;

              const dx = stars[i].x - stars[j].x;
              const dy = stars[i].y - stars[j].y;
              const distSq = dx * dx + dy * dy;

              // Connect within ~100px distance
              if (distSq < 10000) {
                const dist = Math.sqrt(distSq);
                const alpha = (1 - dist / 100) * 0.09 * Math.min(stars[i].alpha, stars[j].alpha);

                const x1 = stars[i].x + offsetX * 0.8;
                const y1 = stars[i].y + offsetY * 0.8;
                const x2 = stars[j].x + offsetX * 0.8;
                const y2 = stars[j].y + offsetY * 0.8;

                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = `rgba(212, 175, 55, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 0.75;
                ctx.stroke();
                connections++;
              }
            }
          }
          ctx.restore();
        }

        // 3. Update and draw floating cosmic dust
        for (let i = 0; i < dustParticles.length; i++) {
          dustParticles[i].update();
          dustParticles[i].draw(ctx, offsetX, offsetY);
        }

        // 4. Update and draw golden light trails
        for (let i = 0; i < goldTrails.length; i++) {
          goldTrails[i].update();
          goldTrails[i].draw(ctx, offsetX, offsetY);
        }

        // 5. Update and draw occasional shooting star
        if (!shootingStar.active && currentTime > nextShootingStarTime && !prefersReducedMotion) {
          shootingStar.spawn();
          nextShootingStarTime = currentTime + Math.random() * 4500 + 4000;
        }

        if (shootingStar.active) {
          shootingStar.update();
          shootingStar.draw(ctx);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (!isMobile && !prefersReducedMotion) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="ambient-bg" aria-hidden="true">
      {/* Layer 1: Deep Space Gradient Void */}
      <div className="space-void-base" />

      {/* Layer 2: Soft Morphing Nebula Clouds (High-Visibility & Atmospheric) */}
      <div className="nebula-cloud nebula-purple-violet" />
      <div className="nebula-cloud nebula-midnight-blue" />
      <div className="nebula-cloud nebula-cosmic-gold" />
      <div className="nebula-cloud nebula-royal-indigo" />

      {/* Subtle Space Geometric Mesh */}
      <div className="royal-geometric-mesh" />

      {/* Hero Radial Galaxy Core Spotlight */}
      <div className="hero-radial-spotlight" />

      {/* Layer 3 & 4: Starfield, Dust, Golden Trails & Shooting Stars Canvas */}
      <canvas ref={canvasRef} className="luxury-particle-canvas" />
    </div>
  );
};

export default BackgroundBlobs;
