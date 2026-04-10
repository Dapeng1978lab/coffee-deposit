interface DotRingLogoProps {
  size?: number;
  progress?: number;
  pulse?: boolean;
}

const DotRingLogo = ({ size = 60, progress = 0, pulse = false }: DotRingLogoProps) => {
  const dots = 66;
  const radius = size / 2 - 4;
  const center = size / 2;
  const clampedProgress = Math.max(0, Math.min(progress, dots));

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={pulse ? "animate-ring-pulse" : undefined}
    >
      {Array.from({ length: dots }).map((_, i) => {
        const angle = (-Math.PI / 2) + (2 * Math.PI * i) / dots;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        const isActive = i < clampedProgress;

        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={1.15}
            fill={isActive ? "hsl(var(--accent))" : "hsl(var(--border))"}
            opacity={isActive ? 1 : 0.9}
            style={isActive ? { filter: "drop-shadow(0 0 4px #D4A373)" } : undefined}
          />
        );
      })}
    </svg>
  );
};

export default DotRingLogo;
