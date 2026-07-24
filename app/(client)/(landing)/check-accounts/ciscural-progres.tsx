type CircularProgressProps = {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
};

export function CircularProgress({
  value,
  max = 100,
  size = 160,
  strokeWidth = 18,
  color = "#FBBF24",
  bgColor = "#232433",
}: CircularProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const radius = (size - strokeWidth) / 2;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (percentage / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >
        {/* Background */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
        />

        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset .6s ease",
          }}
        />
      </svg>

      <div className="absolute text-center">
        <h1 className="text-5xl font-bold text-white">
          {value.toFixed(0)}
        </h1>

        <p className="text-lg text-slate-500">
          / {max}
        </p>
      </div>
    </div>
  );
}