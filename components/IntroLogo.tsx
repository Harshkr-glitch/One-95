'use client';

export default function IntroLogo() {
  return (
    <div className="intro-logo">
      <span className="logo-text">
        <span className="one">ONE</span>
        <span className="ninety">95</span>
      </span>

      <style jsx>{`
  .intro-logo {
    animation:
      introReveal 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards,
      logoDrift 28s ease-in-out infinite alternate;
    animation-delay: 0.35s, 3.6s;
    will-change: transform, opacity, filter;
  }

  .logo-text {
    font-size: 3.75rem;
    letter-spacing: 0.18em;
    font-weight: 400;
    display: inline-block;
  }

  .one {
    color: #b21f1f;
  }

  .ninety {
    color: #e7d7a3;
    margin-left: 0.12em;
  }

  @keyframes introReveal {
    0% {
      opacity: 0;
      transform: scale(1.22);
      filter: blur(14px);
    }

    45% {
      opacity: 1;
      filter: blur(2px);
    }

    70% {
      transform: scale(0.99);
      filter: blur(0);
    }

    100% {
      transform: scale(1);
    }
  }

  @keyframes logoDrift {
    0% {
      transform: rotate(0deg) scale(1);
    }
    100% {
      transform: rotate(0.8deg) scale(0.985);
    }
  }
`}</style>

    </div>
  );
}
