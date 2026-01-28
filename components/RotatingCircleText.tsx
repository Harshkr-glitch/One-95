'use client';

export default function RotatingCircleText() {
  return (
    <div className="circle-text-wrapper">
      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        className="circle-text"
      >
        <defs>
          <path
            id="circlePath"
            d="
              M 90, 90
              m -70, 0
              a 70,70 0 1,1 140,0
              a 70,70 0 1,1 -140,0
            "
          />
        </defs>

        <text>
          <textPath href="#circlePath">
            • EXPLORE • COLLECT • EXPERIENCE •
          </textPath>
        </text>

        {/* Center mark (optional) */}
        <circle cx="90" cy="90" r="6" />
      </svg>
    </div>
  );
}
