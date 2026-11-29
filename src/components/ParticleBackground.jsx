const ParticleBackground = () => {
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
    </div>
  );
};

export default ParticleBackground;