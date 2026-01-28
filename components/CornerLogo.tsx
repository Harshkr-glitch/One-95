export default function CornerLogo() {
  return (
    <div className="corner-logo">
      <span className="one">ONE</span>
      <span className="ninety">95</span>

      <style jsx>{`
        .corner-logo {
          position: fixed;
          top: 24px;
          left: 28px;
          font-size: 0.9rem;
          letter-spacing: 0.35em;
          font-weight: 400;
          opacity: 0.65;
          z-index: 60;
          user-select: none;
        }

        .one {
          color: #b21f1f;
        }

        .ninety {
          color: #eadfb2;
          margin-left: 0.1em;
        }
      `}</style>
    </div>
  );
}
