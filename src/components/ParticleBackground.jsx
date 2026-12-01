import { useEffect, useRef, useState } from "react";

const ParticleBackground = () => {
  const [particles, setParticles] = useState([]);
  const particleId = useRef(0);
  const lastPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = event.clientX;
      const y = event.clientY;

      const distance = Math.hypot(
        x - lastPosition.current.x,
        y - lastPosition.current.y
      );

      if (distance < 5) return;

      lastPosition.current = { x, y };

      const newParticles = Array.from({ length: 3 }, () => ({
        id: particleId.current++,
        x: x + (Math.random() - 0.5) * 35,
        y: y + (Math.random() - 0.5) * 35,
        size: Math.random() * 5 + 2,
        duration: Math.random() * 1 + 0.7,
      }));

      setParticles((previous) =>
        [...previous, ...newParticles].slice(-120)
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="particle-background">
      {Array.from({ length: 35 }).map((_, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
            animationDelay: `${(index % 10) * 0.5}s`,
            animationDuration: `${5 + (index % 6)}s`,
          }}
        />
      ))}

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="cursor-particle"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
          }}
          onAnimationEnd={() => {
            setParticles((previous) =>
              previous.filter((item) => item.id !== particle.id)
            );
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;