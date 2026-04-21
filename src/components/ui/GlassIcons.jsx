const gradientMapping = {
  blue: 'linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))',
  purple: 'linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))',
  red: 'linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))',
  indigo: 'linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))',
  orange: 'linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))',
  green: 'linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))',
  cyan: 'linear-gradient(hsl(191, 91%, 37%), hsl(174, 60%, 40%))',
  teal: 'linear-gradient(hsl(168, 76%, 42%), hsl(155, 60%, 40%))',
  emerald: 'linear-gradient(hsl(152, 76%, 40%), hsl(140, 60%, 38%))',
  amber: 'linear-gradient(hsl(43, 96%, 50%), hsl(32, 95%, 48%))',
  violet: 'linear-gradient(hsl(258, 90%, 56%), hsl(248, 90%, 52%))',
  rose: 'linear-gradient(hsl(347, 90%, 54%), hsl(335, 90%, 50%))',
  slate: 'linear-gradient(hsl(217, 20%, 46%), hsl(215, 16%, 38%))',
};

const GlassIcons = ({ items, className }) => {
  const getBackgroundStyle = (color) => ({
    background: gradientMapping[color] || color,
  });

  return (
    <>
      <style>{`
        .glass-icon-btns {
          display: grid;
          grid-gap: 4em 1.5em;
          grid-template-columns: repeat(4, 1fr);
          margin: auto;
          padding: 1em 0 2em;
          overflow: visible;
          justify-items: center;
        }
        @media (max-width: 600px) {
          .glass-icon-btns {
            grid-template-columns: repeat(4, 1fr);
            grid-gap: 40px 8px;
            padding: 8px 4px 24px;
          }
          .glass-icon-btn {
            width: 52px !important;
            height: 52px !important;
            font-size: 16px;
          }
          .glass-icon-btn__back {
            display: none;
          }
          .glass-icon-btn__front {
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
          .glass-icon-btn__icon {
            width: 1.4em;
            height: 1.4em;
          }
          .glass-icon-btn__label {
            font-size: 10px;
          }
        }
        .glass-icon-btn {
          background-color: transparent;
          outline: none;
          position: relative;
          width: 4.5em;
          height: 4.5em;
          perspective: 24em;
          transform-style: preserve-3d;
          -webkit-tap-highlight-color: transparent;
          border: none;
          cursor: pointer;
        }
        .glass-icon-btn__back,
        .glass-icon-btn__front,
        .glass-icon-btn__label {
          transition:
            opacity 0.3s cubic-bezier(0.83, 0, 0.17, 1),
            transform 0.3s cubic-bezier(0.83, 0, 0.17, 1);
        }
        .glass-icon-btn__back,
        .glass-icon-btn__front {
          border-radius: 1.25em;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        .glass-icon-btn__back {
          box-shadow: 0.5em -0.5em 0.75em hsla(223, 10%, 10%, 0.15);
          display: block;
          transform: rotate(15deg);
          transform-origin: 100% 100%;
          will-change: transform;
        }
        .glass-icon-btn__front {
          background-color: hsla(0, 0%, 100%, 0.15);
          box-shadow: 0 0 0 0.1em hsla(0, 0%, 100%, 0.3) inset;
          backdrop-filter: blur(0.75em);
          -webkit-backdrop-filter: blur(0.75em);
          display: flex;
          transform-origin: 80% 50%;
          will-change: transform;
        }
        .glass-icon-btn__icon {
          margin: auto;
          width: 1.5em;
          height: 1.5em;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .glass-icon-btn__icon svg {
          width: 100%;
          height: 100%;
        }
        .glass-icon-btn__label {
          font-size: 0.78em;
          white-space: nowrap;
          text-align: center;
          line-height: 2;
          opacity: 1;
          position: absolute;
          top: 100%;
          right: 0;
          left: 0;
          transform: translateY(20%);
          color: #374151;
          font-weight: 500;
        }
        .glass-icon-btn:focus-visible .glass-icon-btn__back,
        .glass-icon-btn:hover .glass-icon-btn__back {
          transform: rotate(25deg) translate3d(-0.5em, -0.5em, 0.5em);
        }
        .glass-icon-btn:focus-visible .glass-icon-btn__front,
        .glass-icon-btn:hover .glass-icon-btn__front {
          transform: translate3d(0, 0, 2em);
        }
        .glass-icon-btn:focus-visible .glass-icon-btn__label,
        .glass-icon-btn:hover .glass-icon-btn__label {
          opacity: 1;
          transform: translateY(20%);
        }

      `}</style>
      <div className={`glass-icon-btns ${className || ''}`}>
        {items.map((item, index) => (
          <button
            key={index}
            className={`glass-icon-btn ${item.customClass || ''}`}
            aria-label={item.label}
            type="button"
            onClick={item.onClick}
          >
            <span className="glass-icon-btn__back" style={getBackgroundStyle(item.color)} />
            <span className="glass-icon-btn__front">
              <span className="glass-icon-btn__icon" aria-hidden="true">
                {item.icon}
              </span>
            </span>
            <span className="glass-icon-btn__label">{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
};

export default GlassIcons;