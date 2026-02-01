import { useState } from "react";

export default function Proposal() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noStyle, setNoStyle] = useState({});

  const moveNo = () => {
    const x = Math.random() * (window.innerWidth - 160);
    const y = Math.random() * (window.innerHeight - 160);

    setNoStyle({
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`
    });
  };

  return (
    <div className="proposal">
      {!yesClicked ? (
        <>
          <h1 className="love-title">💞 My Love 💞</h1>

          <p className="love-quote">
            “In all the world, there is no heart for me like yours.”
          </p>

          <p className="question">
            Will you be my Valentine? 🌹
          </p>

          <div className="buttons">
            <button className="yes-btn" onClick={() => setYesClicked(true)}>
              YES 💖
            </button>

            <button
              className="no-btn"
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
              style={noStyle}
            >
              NO 😜
            </button>
          </div>
        </>
      ) : (
        <div className="yes-screen">
          <h1>💋 Love You Fayaz 💋</h1>

          {/* 💖 Poem starts here */}
          <div className="poem">
            <p>Every day,</p>

            <p>
              you give me a new reason to fall—not loudly, not suddenly, but
              gently, deeper than the day before.
            </p>

            <p>
              It starts with your eyes, the way they hold a thousand unspoken
              promises, pulling me in without trying, making the world fade
              until it’s just us.
            </p>

            <p>
              Then your lips—not just the smile they curve into, but the comfort
              they carry, the warmth that stays with me long after the moment
              passes.
            </p>

            <p>
              The sound of your smile—a quiet magic that reaches my heart before
              it reaches my ears.
            </p>

            <p>
              Your hands, the way they make everything feel safe, the way even
              the smallest touch turns ordinary seconds into something
              unforgettable.
            </p>

            <p>
              With you, everything feels special—every glance, every pause,
              every breath. Nothing feels small when it’s shared with you.
            </p>

            <p>
              My love for you grows every single day. It started from nothing,
              from negative space, and now it has become infinite.
            </p>

            <p>
              So here I am, with a heart that chooses you again and again.
            </p>

            <p><strong>Happy Valentine’s Day, my love 💘</strong></p>
          </div>
          {/* 💖 Poem ends here */}

          <img
            src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
            alt="Kiss"
            className="kiss-gif"
          />
        </div>
      )}
    </div>
  );
}
