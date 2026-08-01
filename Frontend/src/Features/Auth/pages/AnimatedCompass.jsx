import "../Services/AnimatedCompass.scss";

const AnimatedCompass = () => {
  return (
    <div className="compass-container">

      <div className="glow"></div>

      <svg
        className="compass"
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Ring */}

        <circle
          cx="250"
          cy="250"
          r="185"
          className="outer-ring"
        />

        {/* Inner Ring */}

        <circle
          cx="250"
          cy="250"
          r="155"
          className="inner-ring"
        />

        {/* Tick Marks */}

        {[...Array(36)].map((_, i) => (
          <line
            key={i}
            x1="250"
            y1="70"
            x2="250"
            y2={i % 3 === 0 ? "95" : "85"}
            transform={`rotate(${i * 10} 250 250)`}
            className="tick"
          />
        ))}

        {/* Cardinal Letters */}

        <text x="250" y="48">N</text>
        <text x="250" y="470">S</text>
        <text x="455" y="258">E</text>
        <text x="40" y="258">W</text>

        {/* Needle */}

        <g className="needle">

          <polygon
            points="250,90 270,250 250,220 230,250"
            className="needle-red"
          />

          <polygon
            points="250,410 270,250 250,280 230,250"
            className="needle-blue"
          />

          <circle
            cx="250"
            cy="250"
            r="12"
            className="center-dot"
          />

        </g>

      </svg>

      <h2>InterviewCompass</h2>

      <p>
        Navigate your career with AI-powered interview guidance.
      </p>

    </div>
  );
};

export default AnimatedCompass;