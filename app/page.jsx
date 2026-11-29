"use client";
import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Gift,
  Sparkles,
  Star,
  Mail,
  Camera,
  Music2,
  PartyPopper,
  ArrowDown,
  Cake,
  X,
} from "lucide-react";

// const memories = [
//   { emoji: '📸', title: 'The random snaps', text: 'Tiny everyday moments that somehow become the best memories.' },
//   { emoji: '😂', title: 'Our silly moments', text: 'The conversations that make absolutely no sense—and somehow make perfect sense to us.' },
//   { emoji: '🫶', title: 'A little appreciation', text: 'Thanks for being a familiar, happy part of my days.' },
//   { emoji: '✨', title: 'More memories ahead', text: 'This is only one little page in a friendship full of stories.' },
// ];

const memories = [
  {
    image: "/memories/bestu-1.jpg",
    title: "The random snaps",
    text: "Tiny everyday moments that somehow become the best memories.",
  },
  {
    image: "/memories/bestu-2.jpg",
    title: "Our silly moments",
    text: "The conversations that make absolutely no sense—and somehow make perfect sense to us.",
  },
  {
    image: "/memories/bestu-3.jpg",
    title: "A little appreciation",
    text: "Thanks for being a familiar, happy part of my days.",
  },
  {
    image: "/memories/bestu-5.jpg",
    title: "More memories ahead",
    text: "This is only one little page in a friendship full of stories.",
  },
];

const awards = [
  {
    label: "👑 Queen of Random Snaps",
    image: "/memories/bestu-4.jpg",
    note: "Your random snaps are the reason my gallery is full of happy memories. One more click, one more memory! 📸",
  },
  {
    label: "😂 Chief of Making Me Laugh",
    image: "/memories/bestu-6.jpg",
    note: "Nobody can make me laugh over nothing the way you do. Please never stop. 😂",
  },
  {
    label: "✨ Certified Main Character",
    image: "/memories/bestu-7.jpg",
    note: "Every room feels brighter when you walk in. Main character energy, always. ✨",
  },
  {
    label: "🏆 Bestu of the Year",
    image: "/memories/bestu-1.jpg",
    note: "Not just this year, every year. Thank you for being you. 🏆💗",
  },
];

const extraCss = `
/* ===== Extra cute animations ===== */
.trail-spark, .pop-heart {
    position: fixed;
    z-index: 60;
    pointer-events: none;
    transform: translate(-50%, -50%);
    color: #e58fc3;
    font-size: 16px;
    animation: trailFade 1s ease-out forwards
}
.pop-heart {
    font-size: 22px;
    animation: popOut 1.1s cubic-bezier(.2, .8, .3, 1) forwards
}
@keyframes trailFade {
    from { opacity: .9; transform: translate(-50%, -50%) scale(1) }
    to { opacity: 0; transform: translate(-50%, 18px) scale(.3) rotate(80deg) }
}
@keyframes popOut {
    from { opacity: 1; transform: translate(-50%, -50%) scale(.4) }
    to { opacity: 0; transform: translate(calc(-50% + var(--dx)), -90px) scale(1.3) rotate(25deg) }
}
.rising-hearts {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 1
}
.rising-hearts span {
    position: absolute;
    bottom: -40px;
    opacity: .55;
    animation: riseUp 10s linear infinite
}
@keyframes riseUp {
    0% { transform: translateY(0) translateX(0) scale(.8); opacity: 0 }
    15% { opacity: .6 }
    50% { transform: translateY(-55vh) translateX(18px) scale(1) }
    100% { transform: translateY(-115vh) translateX(-14px) scale(1.15); opacity: 0 }
}
.confetti-burst {
    position: fixed;
    inset: 0;
    z-index: 50;
    pointer-events: none;
    overflow: hidden
}
.confetti-burst span {
    position: absolute;
    top: -30px;
    animation: confettiFall 2.4s ease-in forwards
}
@keyframes confettiFall {
    to { transform: translate(var(--dx), 105vh) rotate(540deg); opacity: .2 }
}
.primary-button, .wish-button, .music-button, .secret-star, .envelope {
    transition: transform .25s cubic-bezier(.3, 1.6, .5, 1), box-shadow .25s
}
.primary-button:hover, .wish-button:hover { animation: wiggle .5s ease-in-out }
.primary-button:active, .wish-button:active, .music-button:active { transform: scale(.92) }
.envelope:hover { animation: wiggle .6s ease-in-out }
.big-gift:hover .gift-box { animation: wiggle .5s ease-in-out infinite }
.memory-card { transition: transform .35s cubic-bezier(.3, 1.6, .5, 1) }
.memory-card:hover { transform: translateY(-8px) rotate(-2deg) scale(1.02) }
.memory-card:nth-child(even):hover { transform: translateY(-8px) rotate(2deg) scale(1.02) }
.award { transition: transform .3s cubic-bezier(.3, 1.6, .5, 1) }
.award:hover { transform: translateX(8px) scale(1.02) }
.tiny-pill { animation: bob 3.5s ease-in-out infinite }
@keyframes wiggle {
    0%, 100% { transform: rotate(0) }
    25% { transform: rotate(-6deg) scale(1.05) }
    75% { transform: rotate(6deg) scale(1.05) }
}
:focus-visible { outline: 3px solid #e58fc3; outline-offset: 3px }
@media (prefers-reduced-motion: reduce) {
    .rising-hearts, .confetti-burst, .trail-spark, .pop-heart { display: none }
    .primary-button:hover, .wish-button:hover, .envelope:hover,
    .big-gift:hover .gift-box, .tiny-pill { animation: none }
    html { scroll-behavior: auto }
}

button.award { font: inherit; color: inherit; text-align: left; width: 100%; cursor: pointer }
.award-modal {
    text-align: center;
    max-width: min(92vw, 440px);
    max-height: calc(100svh - 36px);
    overflow-y: auto;
    padding: 30px 22px 26px
}
.award-modal .close-modal { z-index: 3 }
.award-frame {
    position: relative;
    display: grid;
    place-items: center;
    overflow: hidden;
    border-radius: 22px;
    padding: 12px;
    margin: 4px 0 18px;
    background: #ffffff10;
    animation: popIn .5s cubic-bezier(.3, 1.6, .5, 1)
}
.award-frame::before {
    content: "";
    position: absolute;
    inset: -24px;
    background: var(--img) center / cover;
    filter: blur(24px) brightness(.75);
    opacity: .8
}
.award-photo {
    position: relative;
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: min(52svh, 420px);
    object-fit: contain;
    border-radius: 14px;
    box-shadow: 0 10px 28px #0000004d
}
.award-modal h2 { font-size: clamp(22px, 6.5vw, 30px); line-height: 1.25; margin: 0 0 10px }
.award-modal p { margin: 0 auto; max-width: 34ch; font-size: clamp(13px, 3.6vw, 15px) }
@keyframes popIn { from { transform: scale(.7) rotate(-4deg); opacity: 0 } to { transform: scale(1) rotate(0); opacity: 1 } }
`;

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [award, setAward] = useState(null);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };

  const openSurprise = async () => {
    setOpened(true);
    celebrate();
    const audio = audioRef.current;
    if (audio) {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };
  const [days, setDays] = useState(null);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    const target = new Date("2027-07-31T00:00:00");
    const update = () =>
      setDays(
        Math.max(0, Math.ceil((target.getTime() - Date.now()) / 86400000)),
      );
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const icons = ["✦", "✧", "💖", "🌸", "✨"];
    let last = 0;
    const spawn = (x, y, burst) => {
      const el = document.createElement("span");
      el.className = burst ? "pop-heart" : "trail-spark";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.setProperty("--dx", (Math.random() - 0.5) * 120 + "px");
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1100);
    };
    const onMove = (e) => {
      const now = Date.now();
      if (now - last < 60) return;
      last = now;
      spawn(e.clientX, e.clientY, false);
    };
    const onTap = (e) => {
      for (let i = 0; i < 5; i++) spawn(e.clientX, e.clientY, true);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onTap);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onTap);
    };
  }, []);

  const celebrate = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 2600);
  };

  return (
    <main className="site-shell">
      <style dangerouslySetInnerHTML={{ __html: extraCss }} />
      <div className="floating-decorations" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className={`floating-particle particle-${i % 6}`}
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 23 + 7) % 100}%`,
              animationDelay: `${(i % 6) * -1.2}s`,
              animationDuration: `${5 + (i % 4)}s`,
            }}
          >
            {["✨", "💖", "⭐", "♡", "🌸", "✦"][i % 6]}
          </span>
        ))}
      </div>
      <div className="rising-hearts" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 53 + 6) % 96}%`,
              animationDelay: `${i * -1.7}s`,
              animationDuration: `${9 + (i % 4) * 2}s`,
              fontSize: `${14 + (i % 4) * 5}px`,
            }}
          >
            {["💗", "🩷", "💜", "🌸", "✨"][i % 5]}
          </span>
        ))}
      </div>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="sparkle-field" aria-hidden="true">
        ✦　·　✧　　✦　　·　✧　✦　　·　　✦
      </div>
      <audio
        ref={audioRef}
        src="/birthday-music.mp3"
        loop={false}
        onEnded={() => {
          setMusicOn(false);
        }}
      />
      <button
        className="music-button"
        onClick={toggleMusic}
        aria-label="Toggle music"
      >
        <Music2 size={17} />
        <span>{musicOn ? "Music on" : "Music off"}</span>
      </button>
      {confetti && (
        <div className="confetti-burst" aria-hidden="true">
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 29 + 3) % 100}%`,
                animationDelay: `${(i % 9) * 0.07}s`,
                "--dx": `${((i * 47) % 160) - 80}px`,
                fontSize: `${18 + (i % 4) * 6}px`,
              }}
            >
              {["🎉", "✨", "🎊", "💖", "💫", "🌸"][i % 6]}
            </span>
          ))}
        </div>
      )}

      {!opened ? (
        <section className="hero welcome" id="home">
          <div className="tiny-pill">
            <Sparkles size={14} /> a tiny website, a big smile
          </div>
          <div className="hero-art">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="floating-heart">♡</div>
            <div className="gift-illustration">🎁</div>
            <span className="star s1">✦</span>
            <span className="star s2">✧</span>
            <span className="star s3">✦</span>
            <span className="star s4">✧</span>
          </div>
          <h1>
            Hey, <span>Bestu!</span>
          </h1>
          <p className="hero-copy">
            Someone made a little corner of the internet
            <br className="desktop-only" /> just for you. Ready for your
            surprise?
          </p>
          <button className="primary-button" onClick={openSurprise}>
            Open your surprise <Sparkles size={18} />
          </button>
          <p className="microcopy">
            made with friendship & a sprinkle of magic
          </p>
        </section>
      ) : (
        <>
          <section className="hero birthday" id="birthday">
            <div className="tiny-pill">
              <PartyPopper size={14} /> your special day
            </div>
            <div className="cake-art">
              🎂<span className="cake-spark">✦</span>
            </div>
            <h1>
              Happy Birthday,
              <br />
              <span>Vikasha!</span>
            </h1>
            <p className="hero-copy">
              May your new chapter be full of peaceful days,
              <br className="desktop-only" /> loud laughter, lovely surprises &
              little joys.
            </p>
            <button
              className="wish-button"
              onClick={() => {
                setWishMade(true);
                celebrate();
              }}
            >
              {wishMade ? "Wish sent into the universe ✨" : "Make a wish 🕯️"}
            </button>
            {days !== null && (
              <div className="countdown">
                {days === 0
                  ? "It’s birthday time!"
                  : `${days} days until your birthday celebration 🎀`}
              </div>
            )}
          </section>

          <section className="section memories" id="memories">
            <div className="section-kicker">
              <Camera size={15} /> little moments
            </div>
            <h2>
              A scrapbook of <span>us</span>
            </h2>
            <p className="section-intro">
              Some things don't need a big occasion to become special.
            </p>
            <div className="memory-grid">
              {memories.map((m, i) => (
                <article className={`memory-card card-${i + 1}`} key={m.title}>
                  <div className="memory-photo-wrapper">
                    <img src={m.image} alt={m.title} className="memory-photo" />
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  {/* <span className="card-stamp">MEMORY {String(i+1).padStart(2,'0')}</span> */}
                </article>
              ))}
            </div>
          </section>

          <section className="section awards-section">
            <div className="section-kicker">
              <Star size={15} /> completely official awards
            </div>
            <h2>Bestu awards 🏆</h2>
            <p className="section-intro">
              No jury. No competition. Just facts (probably).
            </p>
            <div className="award-list">
              {awards.map((a, i) => (
                <button
                  className="award"
                  key={a.label}
                  onClick={() => {
                    setAward(a);
                    celebrate();
                  }}
                >
                  <span className="award-number">0{i + 1}</span>
                  <span>{a.label}</span>
                  <span className="award-star">✦</span>
                </button>
              ))}
            </div>
          </section>

          <section className="section letter-section">
            <div className="section-kicker">
              <Mail size={15} /> a little note
            </div>
            <h2>
              You've got a <span>letter</span>
            </h2>
            <p className="section-intro">A few words I wanted you to have.</p>
            <button
              className="envelope"
              onClick={() => setLetterOpen(true)}
              aria-label="Open letter"
            >
              <div className="envelope-back" />
              <div className="letter-paper">
                <Heart fill="currentColor" size={22} />
                <span>for my bestu</span>
              </div>
              <div className="envelope-flap" />
              <div className="envelope-front" />
              <div className="seal">♡</div>
            </button>
            <p className="tap-hint">tap the envelope to open 💌</p>
          </section>

          <section className="section gift-section">
            <div className="section-kicker">
              <Gift size={15} /> one last surprise
            </div>
            <h2>
              Something <span>for you</span>
            </h2>
            <p className="section-intro">
              Because birthdays deserve a little extra sparkle.
            </p>
            <button
              className={`big-gift ${giftOpen ? "opened" : ""}`}
              onClick={() => {
                setGiftOpen(!giftOpen);
                if (!giftOpen) celebrate();
              }}
            >
              <span className="gift-box">🎁</span>
              <span className="gift-label">
                {giftOpen ? "surprise unlocked!" : "tap to unwrap"}
              </span>
            </button>
            {giftOpen && (
              <div className="gift-message reveal">
                <div className="gift-stars">✦ ✧ ✦</div>
                <h3>Your reminder for today 💗</h3>
                <p>
                  You deserve the kind of happiness that feels calm, the kind of
                  laughter that makes your cheeks hurt, and people who
                  appreciate you just as you are. Keep being wonderfully you.
                </p>
                <div className="gift-stars">✧ ✦ ✧</div>
              </div>
            )}
          </section>

          <footer className="footer">
            <button
              className="secret-star"
              onClick={() => setShowSecret(!showSecret)}
              title="A tiny secret"
            >
              ✦
            </button>
            {showSecret && (
              <p className="secret-message">
                Psst… you are someone's favourite notification. 💌
              </p>
            )}
            <p>made for Vikasha, with a little sparkle ✨</p>
            <p className="footer-small">bestu energy, always ♡</p>
          </footer>
        </>
      )}

      {award && (
        <div className="modal-backdrop" onClick={() => setAward(null)}>
          <div
            className="letter-modal award-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setAward(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <div
              className="award-frame"
              style={{ "--img": `url(${award.image})` }}
            >
              <img
                src={award.image}
                alt={award.label}
                className="award-photo"
              />
            </div>
            <h2>{award.label}</h2>
            <p>{award.note}</p>
          </div>
        </div>
      )}

      {letterOpen && (
        <div className="modal-backdrop" onClick={() => setLetterOpen(false)}>
          <div className="letter-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-modal"
              onClick={() => setLetterOpen(false)}
            >
              <X size={18} />
            </button>
            <div className="modal-spark">✦ ✧ ✦</div>
            <h2>Dear Bestu, 💗</h2>
            <p>
              Happy birthday to one of my favourite people to share random
              moments with. Thank you for the laughs, the snaps, the silly
              conversations, and for being part of my days.
            </p>
            <p>
              I hope this year brings you new reasons to smile, dreams that
              slowly come true, kind people, and memories you’ll want to keep
              forever. Whenever life gets a little messy, I hope you remember
              how much goodness you bring just by being yourself.
            </p>
            <p>
              Stay the same wonderfully chaotic, sweet, and unique person. And
              never stop collecting happy moments.
            </p>
            <p className="letter-signoff">
              Happy birthday, Bestu!
              <br />— Fire Blaster ✨
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
