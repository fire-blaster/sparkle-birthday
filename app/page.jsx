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

.game-box, .scratch-wrap { max-width: 420px; margin: 0 auto; text-align: center }
.game-bar { display: flex; justify-content: space-between; padding: 8px 14px; margin-bottom: 10px; border-radius: 30px; background: #ffffff59; font-weight: 600 }
.game-area { position: relative; height: 320px; overflow: hidden; border-radius: 24px; margin-bottom: 16px; background: linear-gradient(180deg, #ffffff22, #d9ceff33); border: 1px solid #ffffff55; touch-action: manipulation }
.game-heart { position: absolute; top: -50px; border: 0; background: transparent; font-size: 36px; cursor: pointer; padding: 4px; animation: heartDrop linear forwards }
@keyframes heartDrop { to { transform: translateY(380px) rotate(25deg) } }
.game-overlay { position: absolute; inset: 0; display: grid; place-items: center; padding: 20px; font-weight: 600; font-size: 18px }
.scratch-wrap { position: relative; height: 150px; border-radius: 22px; overflow: hidden; box-shadow: 0 12px 28px #b28bd533 }
.scratch-prize { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 14px; background: #fff3c9; color: #6b4a2f }
.scratch-canvas { position: absolute; inset: 0; width: 100%; height: 150px; touch-action: none; cursor: crosshair; transition: opacity .6s }
.scratch-canvas.gone { opacity: 0; pointer-events: none }
.wish-slip { max-width: 380px; min-height: 90px; margin: 0 auto 20px; padding: 20px; display: grid; place-items: center; border-radius: 18px 18px 18px 4px; background: #fff8d8; color: #6b4a2f; font-weight: 600; transform: rotate(-1.5deg); animation: slipPop .5s cubic-bezier(.3, 1.6, .5, 1) }
@keyframes slipPop { from { transform: rotate(-1.5deg) scale(.8); opacity: 0 } to { transform: rotate(-1.5deg) scale(1); opacity: 1 } }
.game-section, .scratch-section, .jar-section { text-align: center }
@media (prefers-reduced-motion: reduce) { .game-heart { animation-duration: 4s !important } .wish-slip { animation: none } }

.map-box, .sky-box, .capsule, .secret-box, .openwhen-grid { max-width: 440px; margin: 0 auto; text-align: center }
.map-box svg { width: 100%; height: auto }
.route-line { animation: dashMove 1.5s linear infinite }
@keyframes dashMove { to { stroke-dashoffset: -26 } }
.map-note { margin: 6px 0 0; font-weight: 600 }
.sky { position: relative; height: 260px; border-radius: 24px; background: linear-gradient(180deg, #1c1535, #3a2a63); overflow: hidden; box-shadow: 0 12px 28px #3a2a6355 }
.sky-star { position: absolute; transform: translate(-50%, -50%); border: 0; background: transparent; color: #ffe9a8; font-size: 30px; cursor: pointer; padding: 8px; animation: twinkle 2.4s ease-in-out infinite }
.sky-star.seen { color: #ffb3dd }
@keyframes twinkle { 0%, 100% { opacity: .55; transform: translate(-50%, -50%) scale(.9) } 50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2) } }
.sky-word { position: absolute; inset: auto 0 10px 0; color: #fff; font-weight: 600; font-size: 20px }
.sky-card { min-height: 64px; margin: 12px 0 4px; padding: 12px 16px; border-radius: 18px; background: #ffffff59; font-size: 14px; line-height: 1.6 }
.openwhen-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px }
.openwhen-card { padding: 22px 12px; border: 1px solid #ffffff66; border-radius: 22px; background: #ffffff59; font: inherit; font-weight: 600; font-size: 14px; color: inherit; cursor: pointer; transition: transform .3s cubic-bezier(.3, 1.6, .5, 1) }
.openwhen-card:hover { transform: translateY(-5px) rotate(-2deg) }
.capsule { padding: 22px; border-radius: 24px; background: #ffffff59; line-height: 1.7 }
.capsule.locked b { font-size: 26px }
.capsule-lock { font-size: 44px; animation: bob 3s ease-in-out infinite }
.secret-box { display: flex; flex-direction: column; gap: 12px; align-items: center }
.secret-box input { width: 100%; padding: 14px 18px; border-radius: 30px; border: 1px solid #d9ceff; background: #ffffffcc; color: #29243b; font: inherit; text-align: center }
.secret-box.shake { animation: shakeX .45s }
@keyframes shakeX { 0%, 100% { transform: translateX(0) } 20%, 60% { transform: translateX(-9px) } 40%, 80% { transform: translateX(9px) } }
@media (max-width: 380px) { .openwhen-grid { grid-template-columns: 1fr } }
@media (prefers-reduced-motion: reduce) { .sky-star, .route-line, .capsule-lock, .secret-box.shake { animation: none } }

.candle-section { text-align: center }
.candle-box { max-width: 320px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 14px }
.candle-cake { width: min(260px, 70vw); filter: drop-shadow(0 12px 18px #ff9ec455) }
.candle-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: candleFlick 1s ease-in-out infinite alternate }
@keyframes candleFlick { from { transform: scale(1, 1) rotate(-3deg) } to { transform: scale(.9, 1.12) rotate(3deg) } }
.candle-smoke { opacity: 0 }
.is-out .candle-flame { display: none }
.is-out .candle-smoke { animation: candlePuff 1.8s ease-out forwards }
@keyframes candlePuff { from { opacity: .8; transform: translateY(0) } to { opacity: 0; transform: translateY(-24px) } }
.candle-msg { margin: 0; font-weight: 600 }
@media (prefers-reduced-motion: reduce) { .candle-flame, .is-out .candle-smoke { animation: none } }

.teddy-section { text-align: center }
.teddy-box { max-width: 320px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 12px }
.teddy-wrap { position: relative; width: min(240px, 68vw); cursor: pointer }
.teddy { width: 100%; height: auto; filter: drop-shadow(0 14px 18px #b28bd544); animation: bob 3.4s ease-in-out infinite }
.teddy-eyes { transition: transform .12s }
.blush { opacity: 0; transition: opacity .3s }
.belly-heart { opacity: 0; transition: opacity .3s }
.arm { transition: transform .45s cubic-bezier(.3, 1.6, .5, 1) }
.is-hug .arm-l { transform: rotate(-62deg) }
.is-hug .arm-r { transform: rotate(62deg) }
.is-hug .blush, .is-hug .belly-heart { opacity: .9 }
.is-hug .teddy-body { transform-origin: 110px 230px; animation: teddySquish .5s ease-in-out 2 }
@keyframes teddySquish { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.06, .94) } }
.teddy-heart { position: absolute; bottom: 40%; font-size: 22px; pointer-events: none; animation: heartFloat 1.8s ease-out forwards }
@keyframes heartFloat { from { opacity: 1; transform: translateY(0) scale(.6) } to { opacity: 0; transform: translateY(-130px) scale(1.2) } }
.teddy-msg { margin: 0; font-weight: 600; min-height: 1.6em }
@media (prefers-reduced-motion: reduce) { .teddy, .is-hug .teddy-body, .teddy-heart { animation: none } }
`;

const wishes = [
  "May every day this year feel like cake day 🍰",
  "Wishing you tiny happy surprises all year 🌸",
  "May your favourite people always stay close ✨",
  "Here's to big dreams and even bigger smiles 🎀",
  "May you always find a cozy corner and a sweet treat 🍓",
  "Hoping this year is as bright as you are 💫",
];

function HeartGame({ onDone }) {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(20);
  const [hearts, setHearts] = useState([]);
  const [best, setBest] = useState(0);
  const idRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const spawn = setInterval(() => {
      idRef.current += 1;
      const h = {
        id: idRef.current,
        left: 6 + Math.random() * 82,
        dur: 2.4 + Math.random() * 1.6,
        icon: ["💗", "💖", "🩷", "💜", "⭐"][Math.floor(Math.random() * 5)],
      };
      setHearts((p) => [...p.slice(-14), h]);
    }, 550);
    const tick = setInterval(() => setTime((t) => t - 1), 1000);
    return () => {
      clearInterval(spawn);
      clearInterval(tick);
    };
  }, [playing]);

  useEffect(() => {
    if (playing && time <= 0) {
      setPlaying(false);
      setHearts([]);
      setBest((b) => Math.max(b, score));
      onDone();
    }
  }, [time, playing, score, onDone]);

  const start = () => {
    setScore(0);
    setTime(20);
    setHearts([]);
    setPlaying(true);
  };
  const catchHeart = (id) => {
    setHearts((p) => p.filter((h) => h.id !== id));
    setScore((v) => v + 1);
  };

  return (
    <div className="game-box">
      <div className="game-bar">
        <span>💗 {score}</span>
        <span>⏱ {playing ? time : 20}s</span>
        <span>🏆 {best}</span>
      </div>
      <div className="game-area">
        {hearts.map((h) => (
          <button
            key={h.id}
            className="game-heart"
            style={{ left: `${h.left}%`, animationDuration: `${h.dur}s` }}
            onPointerDown={(e) => {
              e.stopPropagation();
              catchHeart(h.id);
            }}
            onAnimationEnd={() =>
              setHearts((p) => p.filter((x) => x.id !== h.id))
            }
            aria-label="Catch heart"
          >
            {h.icon}
          </button>
        ))}
        {!playing && (
          <div className="game-overlay">
            {best > 0
              ? `Time's up! You caught ${score} 💖`
              : "Catch as many hearts as you can!"}
          </div>
        )}
      </div>
      {!playing && (
        <button className="primary-button" onClick={start}>
          {best > 0 ? "Play again" : "Start game"} 🎮
        </button>
      )}
    </div>
  );
}

function ScratchCard({ onDone }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);
  const moves = useRef(0);

  useEffect(() => {
    const c = canvasRef.current;
    const w = wrapRef.current.clientWidth;
    c.width = w;
    c.height = 150;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, w, 150);
    grad.addColorStop(0, "#f6cde3");
    grad.addColorStop(1, "#d9ceff");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, 150);
    g.fillStyle = "#7a5f95";
    g.font = "600 18px sans-serif";
    g.textAlign = "center";
    g.fillText("✦ Scratch here ✦", w / 2, 82);
  }, []);

  const scratch = (e) => {
    if (!drawing.current || revealed) return;
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    const g = c.getContext("2d");
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.arc(e.clientX - r.left, e.clientY - r.top, 20, 0, Math.PI * 2);
    g.fill();
    moves.current += 1;
    if (moves.current % 8 === 0) {
      const d = g.getImageData(0, 0, c.width, c.height).data;
      let clear = 0;
      for (let i = 3; i < d.length; i += 40) if (d[i] === 0) clear++;
      if (clear / (d.length / 40) > 0.4) {
        setRevealed(true);
        onDone();
      }
    }
  };

  return (
    <div className="scratch-wrap" ref={wrapRef}>
      <div className="scratch-prize">
        <b>🎟️ Coupon unlocked!</b>
        <span>You're my favourite person, even from far away 🌸</span>
      </div>
      <canvas
        ref={canvasRef}
        className={`scratch-canvas ${revealed ? "gone" : ""}`}
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={() => (drawing.current = false)}
        onPointerCancel={() => (drawing.current = false)}
      />
    </div>
  );
}

const MY_CITY = "Surat";
const HER_CITY = "Mihona";
const DISTANCE = "1,040 km";
const CAPSULE_DATE = "2027-07-31T00:00:00";
const SECRET_WORD = "bestu";

const openWhen = [
  {
    t: "💭 Open when you miss me",
    m: "I miss you too, always. Close your eyes, think of our silliest moment, and smile. I'm just a message away.",
  },
  {
    t: "🌧️ Open when you're sad",
    m: "It's okay to have a bad day. You're stronger than you think, and I'm proud of you. Sending you the biggest virtual hug.",
  },
  {
    t: "😂 Open when you need a laugh",
    m: "Remember that time we couldn't stop laughing over nothing? Think of that. Now go and be chaotic, you queen.",
  },
  {
    t: "🌙 Open when you can't sleep",
    m: "Take a deep breath. Tomorrow will be kinder. Sleep well, bestu, and dream something sweet.",
  },
];

const skyStars = [
  {
    x: 14,
    y: 22,
    t: "Our random snaps",
    m: "Every random photo became a happy memory.",
  },
  {
    x: 38,
    y: 58,
    t: "Our silly talks",
    m: "Conversations that make no sense, but somehow make perfect sense to us.",
  },
  {
    x: 62,
    y: 20,
    t: "Late-night laughs",
    m: "The kind of laughing that makes your cheeks hurt.",
  },
  {
    x: 80,
    y: 55,
    t: "Little moments",
    m: "Tiny everyday things that turned into the best memories.",
  },
  {
    x: 50,
    y: 82,
    t: "More to come",
    m: "This is only one page of a very long story.",
  },
];

function DistanceMap() {
  return (
    <div className="map-box">
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label="Map showing the distance between two friends"
      >
        <path
          id="route"
          d="M50 150 Q160 0 270 62"
          fill="none"
          stroke="#e58fc3"
          strokeWidth="2.5"
          strokeDasharray="6 7"
          className="route-line"
        />
        <circle cx="50" cy="150" r="9" fill="#e58fc3" />
        <circle cx="270" cy="62" r="9" fill="#9f8cdb" />
        <text
          x="50"
          y="178"
          textAnchor="middle"
          fontSize="13"
          fill="currentColor"
        >
          {MY_CITY}
        </text>
        <text
          x="270"
          y="90"
          textAnchor="middle"
          fontSize="13"
          fill="currentColor"
        >
          {HER_CITY}
        </text>
        <text fontSize="22" textAnchor="middle">
          💗
          <animateMotion dur="5s" repeatCount="indefinite">
            <mpath href="#route" />
          </animateMotion>
        </text>
      </svg>
      <p className="map-note">{DISTANCE} apart, but always close at heart 💗</p>
    </div>
  );
}

function StarSky({ onDone }) {
  const [seen, setSeen] = useState([]);
  const [active, setActive] = useState(null);
  const tap = (i) => {
    setActive(i);
    if (!seen.includes(i)) {
      const next = [...seen, i];
      setSeen(next);
      if (next.length === skyStars.length) onDone();
    }
  };
  const done = seen.length === skyStars.length;
  return (
    <div className="sky-box">
      <div className="sky">
        {skyStars.map((st, i) => (
          <button
            key={st.t}
            className={`sky-star ${seen.includes(i) ? "seen" : ""}`}
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              animationDelay: `${i * 0.4}s`,
            }}
            onClick={() => tap(i)}
            aria-label={st.t}
          >
            ✦
          </button>
        ))}
        {done && <div className="sky-word">Bestu 💫</div>}
      </div>
      <div className="sky-card">
        {active === null ? (
          "Tap a star ✨"
        ) : (
          <>
            <b>{skyStars[active].t}</b>
            <br />
            {skyStars[active].m}
          </>
        )}
      </div>
      <small>
        {seen.length}/{skyStars.length} stars found
      </small>
    </div>
  );
}

function OpenWhen({ onDone }) {
  const [sel, setSel] = useState(null);
  return (
    <>
      <div className="openwhen-grid">
        {openWhen.map((o, i) => (
          <button
            key={o.t}
            className="openwhen-card"
            onClick={() => {
              setSel(i);
              onDone();
            }}
          >
            {o.t}
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className="modal-backdrop" onClick={() => setSel(null)}>
          <div
            className="letter-modal award-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSel(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <h2>{openWhen[sel].t}</h2>
            <p>{openWhen[sel].m}</p>
          </div>
        </div>
      )}
    </>
  );
}

function TimeCapsule() {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const preview = window.location.search.includes("unlock");
    const tick = () =>
      setLeft(preview ? 0 : new Date(CAPSULE_DATE).getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (left === null) return null;
  if (left > 0) {
    const d = Math.floor(left / 86400000);
    const h = Math.floor((left % 86400000) / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    return (
      <div className="capsule locked">
        <div className="capsule-lock">🔒</div>
        <p>This letter opens on her birthday</p>
        <b>
          {d}d {h}h {m}m
        </b>
      </div>
    );
  }
  return (
    <div className="capsule">
      <h3>💌 Your time capsule is open!</h3>
      <p>
        Hey bestu, I wrote this a long time ago, for today. I hope this year
        gave you everything you wished for. Whatever happened, I'm so proud of
        you, and I'm so lucky to be your friend. Happy birthday, again and
        always. 💗
      </p>
    </div>
  );
}

function SecretPage({ onDone }) {
  const [val, setVal] = useState("");
  const [ok, setOk] = useState(false);
  const [shake, setShake] = useState(false);
  const check = () => {
    if (val.trim().toLowerCase() === SECRET_WORD) {
      setOk(true);
      onDone();
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };
  if (ok) {
    return (
      <div className="capsule">
        <h3>🗝️ You found the secret!</h3>
        <p>
          Only you and I know this word. Here's my secret promise: wherever you
          are, I'll always be your biggest fan. 💗
        </p>
      </div>
    );
  }
  return (
    <div className={`secret-box ${shake ? "shake" : ""}`}>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        placeholder="Type our secret word…"
        aria-label="Secret word"
      />
      <button className="primary-button" onClick={check}>
        Unlock 🔓
      </button>
      {shake && <small>Hmm, not quite. Think about our inside joke 😉</small>}
    </div>
  );
}

function CandleCake({ onDone }) {
  const [out, setOut] = useState(false);
  const toggle = () => {
    if (!out) onDone();
    setOut(!out);
  };
  return (
    <div className={`candle-box ${out ? "is-out" : ""}`}>
      <svg
        viewBox="0 0 240 230"
        className="candle-cake"
        role="img"
        aria-label="Birthday cake with candles"
      >
        <ellipse cx="120" cy="214" rx="100" ry="12" fill="#e9d7ff" />
        <rect x="36" y="140" width="168" height="70" rx="22" fill="#ffc2dc" />
        <path
          d="M36 160q14 18 28 0t28 0 28 0 28 0 28 0 28 0v-8a22 22 0 0 0-22-22H58a22 22 0 0 0-22 22z"
          fill="#fff"
        />
        <rect x="62" y="84" width="116" height="62" rx="20" fill="#d6c1ff" />
        <path
          d="M62 108q12 16 24 0t24 0 24 0 24 0 22 0v-6a20 20 0 0 0-20-20H82a20 20 0 0 0-20 20z"
          fill="#fff"
        />
        <circle cx="90" cy="178" r="5" fill="#ff8fbd" />
        <circle cx="120" cy="186" r="5" fill="#b99cff" />
        <circle cx="150" cy="178" r="5" fill="#ffd36e" />
        {[84, 120, 156].map((x, i) => (
          <g key={x}>
            <rect
              x={x - 6}
              y="52"
              width="12"
              height="34"
              rx="5"
              fill="#ffd36e"
            />
            <g
              className="candle-flame"
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <path
                d={`M${x} 18c9 11 11 18 0 29-11-11-9-18 0-29z`}
                fill="#ffb347"
              />
              <path
                d={`M${x} 29c4 6 4 11 0 16-4-5-4-10 0-16z`}
                fill="#fff3b0"
              />
            </g>
            <path
              className="candle-smoke"
              d={`M${x} 44q-7-9 0-16t0-12`}
              stroke="#b9a9d0"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
      <p className="candle-msg">
        {out
          ? "Wish made! May it come true 💫"
          : "Close your eyes, make a wish, then blow!"}
      </p>
      <button className="wish-button" onClick={toggle}>
        {out ? "Light them again 🕯️" : "Blow the candles 🎂"}
      </button>
    </div>
  );
}

function TeddyHug({ onDone }) {
  const [hug, setHug] = useState(false);
  const [count, setCount] = useState(0);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);
  const msgs = [
    "Tap me for a hug! 🧸",
    "Hug delivered across " + DISTANCE + "! 🤗",
    "Teddy is holding you extra tight 💗",
    "Teddy will keep hugging you until we meet 🫶",
  ];

  useEffect(() => {
    const move = (e) => {
      const r = svgRef.current?.getBoundingClientRect();
      if (!r) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / 40;
      const dy = (e.clientY - (r.top + r.height * 0.4)) / 40;
      setLook({
        x: Math.max(-4, Math.min(4, dx)),
        y: Math.max(-3, Math.min(3, dy)),
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const giveHug = () => {
    setHug(true);
    setCount((c) => c + 1);
    onDone();
    setTimeout(() => setHug(false), 2200);
  };

  return (
    <div className={`teddy-box ${hug ? "is-hug" : ""}`}>
      <div className="teddy-wrap" onClick={giveHug}>
        <svg
          ref={svgRef}
          viewBox="0 0 220 250"
          className="teddy"
          role="img"
          aria-label="A cute teddy bear giving a hug"
        >
          <g className="teddy-body">
            <circle cx="58" cy="52" r="26" fill="#c98f5e" />
            <circle cx="162" cy="52" r="26" fill="#c98f5e" />
            <circle cx="58" cy="52" r="14" fill="#f3cfa8" />
            <circle cx="162" cy="52" r="14" fill="#f3cfa8" />
            <ellipse cx="110" cy="205" rx="58" ry="46" fill="#d9a06b" />
            <ellipse cx="110" cy="210" rx="34" ry="30" fill="#f3cfa8" />
            <ellipse cx="78" cy="238" rx="20" ry="11" fill="#c98f5e" />
            <ellipse cx="142" cy="238" rx="20" ry="11" fill="#c98f5e" />
            <g className="arm arm-l" style={{ transformOrigin: "72px 170px" }}>
              <ellipse cx="54" cy="196" rx="15" ry="36" fill="#c98f5e" />
            </g>
            <g className="arm arm-r" style={{ transformOrigin: "148px 170px" }}>
              <ellipse cx="166" cy="196" rx="15" ry="36" fill="#c98f5e" />
            </g>
            <circle cx="110" cy="100" r="62" fill="#d9a06b" />
            <ellipse cx="110" cy="122" rx="27" ry="21" fill="#f3cfa8" />
            <ellipse cx="110" cy="112" rx="9" ry="6.5" fill="#5a3a2a" />
            <path
              d="M110 118v8m-10 0q10 9 20 0"
              stroke="#5a3a2a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <g
              className="teddy-eyes"
              style={{ transform: `translate(${look.x}px, ${look.y}px)` }}
            >
              <circle cx="86" cy="92" r="8" fill="#2b1d18" />
              <circle cx="134" cy="92" r="8" fill="#2b1d18" />
              <circle cx="88.5" cy="89.5" r="2.5" fill="#fff" />
              <circle cx="136.5" cy="89.5" r="2.5" fill="#fff" />
            </g>
            <ellipse
              className="blush"
              cx="68"
              cy="112"
              rx="11"
              ry="7"
              fill="#ff8fb3"
            />
            <ellipse
              className="blush"
              cx="152"
              cy="112"
              rx="11"
              ry="7"
              fill="#ff8fb3"
            />
            <text
              className="belly-heart"
              x="110"
              y="222"
              textAnchor="middle"
              fontSize="30"
            >
              💗
            </text>
          </g>
        </svg>
        {hug &&
          [0, 1, 2, 3, 4].map((i) => (
            <span
              key={i + "-" + count}
              className="teddy-heart"
              style={{
                left: `${22 + i * 14}%`,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              💗
            </span>
          ))}
      </div>
      <p className="teddy-msg">
        {count === 0 ? msgs[0] : msgs[1 + (count % 3)]}
      </p>
      <button className="wish-button" onClick={giveHug}>
        Send a hug 🤗
      </button>
      <small>
        {count > 0
          ? count + (count === 1 ? " hug sent" : " hugs sent")
          : "Distance can't stop teddy hugs"}
      </small>
    </div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [award, setAward] = useState(null);
  const [wish, setWish] = useState("");
  const [wishKey, setWishKey] = useState(0);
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

          <section className="section candle-section">
            <div className="section-kicker">
              <Cake size={15} /> make a wish
            </div>
            <h2>
              Blow the <span>candles</span>
            </h2>
            <CandleCake onDone={celebrate} />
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

          <section className="section">
            <div className="section-kicker">
              <Heart size={15} /> far, yet close
            </div>
            <h2>
              Distance <span>map</span>
            </h2>
            <DistanceMap />
          </section>

          <section className="section teddy-section">
            <div className="section-kicker">
              <Heart size={15} /> a hug from far
            </div>
            <h2>
              Teddy <span>hug</span>
            </h2>
            <p className="section-intro">Teddy hugs you till I can.</p>
            <TeddyHug onDone={celebrate} />
          </section>

          <section className="section">
            <div className="section-kicker">
              <Star size={15} /> memory sky
            </div>
            <h2>
              Our little <span>stars</span>
            </h2>
            <p className="section-intro">
              Every star holds a memory. Can you find them all?
            </p>
            <StarSky onDone={celebrate} />
          </section>

          <section className="section">
            <div className="section-kicker">
              <Mail size={15} /> open when
            </div>
            <h2>
              Open <span>when...</span>
            </h2>
            <p className="section-intro">A letter for every mood.</p>
            <OpenWhen onDone={celebrate} />
          </section>

          <section className="section">
            <div className="section-kicker">
              <Gift size={15} /> time capsule
            </div>
            <h2>
              A letter from <span>the past</span>
            </h2>
            <TimeCapsule />
          </section>

          <section className="section">
            <div className="section-kicker">
              <Sparkles size={15} /> secret page
            </div>
            <h2>
              Only for <span>you</span>
            </h2>
            <p className="section-intro">Type the secret word only we know.</p>
            <SecretPage onDone={celebrate} />
          </section>

          <section className="section game-section">
            <div className="section-kicker">
              <PartyPopper size={15} /> a tiny game
            </div>
            <h2>
              Catch the <span>hearts</span>
            </h2>
            <p className="section-intro">
              Tap the hearts before they fall. You have 20 seconds!
            </p>
            <HeartGame onDone={celebrate} />
          </section>

          <section className="section scratch-section">
            <div className="section-kicker">
              <Gift size={15} /> a lucky surprise
            </div>
            <h2>
              Scratch your <span>card</span>
            </h2>
            <p className="section-intro">
              Use your finger or mouse to scratch.
            </p>
            <ScratchCard onDone={celebrate} />
          </section>

          <section className="section jar-section">
            <div className="section-kicker">
              <Sparkles size={15} /> wish jar
            </div>
            <h2>
              Pull a <span>wish</span>
            </h2>
            <div className="wish-slip" key={wishKey}>
              {wish || "Tap the button to pull a wish from the jar 🫙"}
            </div>
            <button
              className="wish-button"
              onClick={() => {
                let n;
                do {
                  n = wishes[Math.floor(Math.random() * wishes.length)];
                } while (n === wish);
                setWish(n);
                setWishKey((k) => k + 1);
                celebrate();
              }}
            >
              Pull a wish 🫙
            </button>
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
