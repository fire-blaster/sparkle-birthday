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

function Fireworks() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current;
    const g = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const colors = [
      "#ffd36e",
      "#ff8fbd",
      "#c5a5ff",
      "#8fd3ff",
      "#ffb347",
      "#fff3bf",
    ];
    const pick = () => colors[Math.floor(Math.random() * colors.length)];
    let rockets = [];
    let sparks = [];
    let raf;
    let last = 0;
    let stop = false;
    const launch = () => {
      rockets.push({
        x: window.innerWidth * (0.15 + Math.random() * 0.7),
        y: window.innerHeight,
        ty: window.innerHeight * (0.15 + Math.random() * 0.35),
        vy: -(7 + Math.random() * 3),
        c: pick(),
      });
    };
    const burst = (x, y, col) => {
      const n = 48 + Math.floor(Math.random() * 24);
      const mix = Math.random() < 0.5;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const sp = 2 + Math.random() * 3.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          c: mix ? pick() : col,
        });
      }
    };
    const loop = (t) => {
      if (stop) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "rgba(0,0,0,0.22)";
      g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "lighter";
      if (t - last > 420) {
        launch();
        last = t;
      }
      rockets = rockets.filter((r) => {
        r.y += r.vy;
        r.vy *= 0.99;
        if (r.y <= r.ty || r.vy > -2) {
          burst(r.x, r.y, r.c);
          return false;
        }
        g.fillStyle = r.c;
        g.beginPath();
        g.arc(r.x, r.y, 2.2, 0, 6.283);
        g.fill();
        return true;
      });
      sparks = sparks.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.045;
        p.life -= 0.014;
        if (p.life <= 0) return false;
        g.globalAlpha = p.life;
        g.fillStyle = p.c;
        g.beginPath();
        g.arc(p.x, p.y, 2, 0, 6.283);
        g.fill();
        g.globalAlpha = 1;
        return true;
      });
      raf = requestAnimationFrame(loop);
    };
    launch();
    raf = requestAnimationFrame(loop);
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="fw-canvas" aria-hidden="true" />;
}

function CandleCake() {
  const [out, setOut] = useState(false);
  const [show, setShow] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = () => {
    clearTimeout(timer.current);
    if (!out) {
      setShow(true);
      timer.current = setTimeout(() => setShow(false), 7000);
    } else {
      setShow(false);
    }
    setOut(!out);
  };
  return (
    <div className={`candle-box ${out ? "is-out" : ""}`}>
      {show && (
        <div className="fw-layer" aria-hidden="true">
          <Fireworks />
          <div className="hb-text">
            {["Happy", "Birthday!"].map((w, wi) => (
              <div className="hb-line" key={w}>
                {w.split("").map((ch, i) => (
                  <span
                    key={i}
                    style={{ animationDelay: `${(wi * 6 + i) * 0.07}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            ))}
            <div className="hb-sub">✨ may all your wishes come true 💖 ✨</div>
          </div>
        </div>
      )}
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

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const winnerOf = (b) => {
  for (const [a, c, d] of LINES)
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return null;
};
const pickMove = (b) => {
  const empty = b.map((v, i) => (v ? null : i)).filter((i) => i !== null);
  const find = (mark) => {
    for (const l of LINES) {
      const vals = l.map((i) => b[i]);
      if (vals.filter((v) => v === mark).length === 2 && vals.includes(null))
        return l[vals.indexOf(null)];
    }
    return null;
  };
  if (Math.random() < 0.25)
    return empty[Math.floor(Math.random() * empty.length)];
  const w = find("O");
  if (w !== null) return w;
  const bl = find("X");
  if (bl !== null) return bl;
  if (b[4] === null) return 4;
  const corners = [0, 2, 6, 8].filter((i) => b[i] === null);
  if (corners.length)
    return corners[Math.floor(Math.random() * corners.length)];
  return empty[0];
};

function TicTacToe({ onDone }) {
  const [b, setB] = useState(Array(9).fill(null));
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);
  const win = winnerOf(b);
  const full = b.every(Boolean);
  const over = Boolean(win) || full;
  useEffect(() => () => clearTimeout(timer.current), []);

  const play = (i) => {
    if (b[i] || over || busy) return;
    const nb = [...b];
    nb[i] = "X";
    setB(nb);
    if (winnerOf(nb)) {
      onDone();
      return;
    }
    if (nb.every(Boolean)) return;
    setBusy(true);
    timer.current = setTimeout(() => {
      const n = [...nb];
      const m = pickMove(n);
      if (m !== undefined) n[m] = "O";
      setB(n);
      setBusy(false);
    }, 600);
  };
  const reset = () => {
    clearTimeout(timer.current);
    setB(Array(9).fill(null));
    setBusy(false);
  };
  const msg =
    win === "X"
      ? "You beat Teddy! 🎉 Teddy says: okay, you are the champion!"
      : win === "O"
        ? "Teddy won this one 🧸 Try again!"
        : full
          ? "It is a draw 🤝"
          : busy
            ? "Teddy is thinking… 🧸"
            : "Your turn 💗";

  return (
    <div className="ttt-box">
      <div className="ttt-board">
        {b.map((v, i) => (
          <button
            key={i}
            className={`ttt-cell ${v ? "filled" : ""}`}
            onClick={() => play(i)}
            aria-label={`Cell ${i + 1}`}
          >
            {v === "X" ? "💗" : v === "O" ? "🧸" : ""}
          </button>
        ))}
      </div>
      <p className="ttt-msg" aria-live="polite">
        {msg}
      </p>
      <button className="wish-button" onClick={reset}>
        {over ? "Play again 🎮" : "Restart"}
      </button>
    </div>
  );
}

function PillowFight({ onDone }) {
  const [hp, setHp] = useState({ p: 100, t: 100 });
  const [charge, setCharge] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("Pick your move! 🛏️");
  const [hit, setHit] = useState(null);
  const timers = useRef([]);
  const over = hp.p <= 0 || hp.t <= 0;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const flash = (who) => {
    setHit(who);
    later(() => setHit(null), 400);
  };

  const teddyTurn = (php, thp) => {
    const r = Math.random();
    if (thp < 60 && r < 0.2) {
      const h = rnd(10, 14);
      setHp((s) => ({ ...s, t: Math.min(100, s.t + h) }));
      setMsg(`Teddy hugs himself and heals ${h} 🧸💗`);
      setBusy(false);
      return;
    }
    const big = r < 0.7;
    const d = big ? rnd(10, 16) : rnd(6, 10);
    const np = Math.max(0, php - d);
    setHp((s) => ({ ...s, p: np }));
    flash("p");
    setMsg(
      np <= 0
        ? "Teddy won this round 🧸 Rematch?"
        : big
          ? `Teddy swings a pillow! −${d} 🛏️`
          : `Teddy tickles you! −${d} 🪶`,
    );
    setBusy(false);
  };

  const move = (type) => {
    if (busy || over || (type === "special" && charge < 3)) return;
    const n = { ...hp };
    let text = "";
    if (type === "pillow") {
      const d = rnd(12, 20);
      n.t = Math.max(0, hp.t - d);
      text = `You smash Teddy with a pillow! −${d} 🛏️`;
      flash("t");
    } else if (type === "tickle") {
      const d = rnd(8, 14);
      n.t = Math.max(0, hp.t - d);
      text = `You tickle Teddy! −${d} 🪶`;
      flash("t");
    } else if (type === "hug") {
      const h = rnd(12, 18);
      n.p = Math.min(100, hp.p + h);
      text = `You hug yourself and heal ${h} 🤗`;
    } else {
      const d = rnd(28, 38);
      n.t = Math.max(0, hp.t - d);
      text = `SPARKLE BLAST! −${d} ✨💥`;
      flash("t");
    }
    setCharge(type === "special" ? 0 : Math.min(3, charge + 1));
    setHp(n);
    if (n.t <= 0) {
      setMsg(
        "You won! 🎉 Teddy says: okay okay, you are the pillow champion 👑",
      );
      onDone();
      return;
    }
    setMsg(text);
    setBusy(true);
    later(() => teddyTurn(n.p, n.t), 900);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setHp({ p: 100, t: 100 });
    setCharge(0);
    setBusy(false);
    setHit(null);
    setMsg("Pick your move! 🛏️");
  };

  return (
    <div className="fight-box">
      <div className="fight-arena">
        <div
          className={`fighter ${hit === "p" ? "is-hit" : ""} ${hp.p <= 0 ? "ko" : ""}`}
        >
          <span className="fighter-emoji">🦄</span>
          <div className="hp">
            <i style={{ width: `${hp.p}%` }} />
          </div>
          <small>You · {hp.p}</small>
        </div>
        <div className="vs">VS</div>
        <div
          className={`fighter ${hit === "t" ? "is-hit" : ""} ${hp.t <= 0 ? "ko" : ""}`}
        >
          <span className="fighter-emoji">🧸</span>
          <div className="hp">
            <i style={{ width: `${hp.t}%` }} />
          </div>
          <small>Teddy · {hp.t}</small>
        </div>
      </div>
      <p className="fight-msg" aria-live="polite">
        {msg}
      </p>
      {over ? (
        <button className="primary-button" onClick={reset}>
          Rematch 🥊
        </button>
      ) : (
        <div className="fight-moves">
          <button
            className="move-btn"
            disabled={busy}
            onClick={() => move("pillow")}
          >
            Pillow smash 🛏️
          </button>
          <button
            className="move-btn"
            disabled={busy}
            onClick={() => move("tickle")}
          >
            Tickle 🪶
          </button>
          <button
            className="move-btn"
            disabled={busy}
            onClick={() => move("hug")}
          >
            Hug heal 🤗
          </button>
          <button
            className="move-btn special"
            disabled={busy || charge < 3}
            onClick={() => move("special")}
          >
            Sparkle blast ✨ {charge >= 3 ? "READY" : `${charge}/3`}
          </button>
        </div>
      )}
    </div>
  );
}

const dressHats = [
  { k: "party", l: "Party hat 🎉" },
  { k: "crown", l: "Crown 👑" },
  { k: "flowers", l: "Flower crown 🌸" },
];
const dressFaces = [
  { k: "round", l: "Round glasses 🤓" },
  { k: "hearts", l: "Heart glasses 😍" },
  { k: "sun", l: "Sunglasses 😎" },
];
const dressNecks = [
  { k: "bow", l: "Bow 🎀" },
  { k: "scarf", l: "Scarf 🧣" },
];

function DressUpTeddy({ onDone }) {
  const [hat, setHat] = useState("party");
  const [face, setFace] = useState(null);
  const [neck, setNeck] = useState("bow");
  const svgRef = useRef(null);
  const heart = (x, y) =>
    `M${x} ${y + 10}C${x - 16} ${y - 4} ${x - 6} ${y - 16} ${x} ${y - 6}C${x + 6} ${y - 16} ${x + 16} ${y - 4} ${x} ${y + 10}Z`;
  const groups = [
    { name: "Hat", opts: dressHats, val: hat, set: setHat },
    { name: "Face", opts: dressFaces, val: face, set: setFace },
    { name: "Neck", opts: dressNecks, val: neck, set: setNeck },
  ];
  const rand = (opts) =>
    [null, ...opts.map((o) => o.k)][
      Math.floor(Math.random() * (opts.length + 1))
    ];
  const surprise = () => {
    setHat(rand(dressHats) || "crown");
    setFace(rand(dressFaces));
    setNeck(rand(dressNecks));
    onDone();
  };
  const clear = () => {
    setHat(null);
    setFace(null);
    setNeck(null);
  };
  const save = () => {
    const xml = new XMLSerializer().serializeToString(svgRef.current);
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 660;
      c.height = 822;
      const g = c.getContext("2d");
      const grad = g.createLinearGradient(0, 0, 660, 822);
      grad.addColorStop(0, "#ffd6ea");
      grad.addColorStop(1, "#d9ceff");
      g.fillStyle = grad;
      g.fillRect(0, 0, 660, 822);
      g.drawImage(img, 0, 0, 660, 822);
      URL.revokeObjectURL(url);
      c.toBlob((b) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b);
        a.download = "my-teddy.png";
        a.click();
      });
    };
    img.src = url;
    onDone();
  };

  return (
    <div className="dress-box">
      <svg
        ref={svgRef}
        viewBox="0 -24 220 274"
        width="220"
        height="274"
        className="dress-teddy"
        role="img"
        aria-label="Teddy bear you can dress up"
      >
        <circle cx="58" cy="52" r="26" fill="#c98f5e" />
        <circle cx="162" cy="52" r="26" fill="#c98f5e" />
        <circle cx="58" cy="52" r="14" fill="#f3cfa8" />
        <circle cx="162" cy="52" r="14" fill="#f3cfa8" />
        <ellipse cx="110" cy="205" rx="58" ry="46" fill="#d9a06b" />
        <ellipse cx="110" cy="210" rx="34" ry="30" fill="#f3cfa8" />
        <path d={heart(110, 214)} fill="#ff8fbd" />
        <ellipse cx="78" cy="238" rx="20" ry="11" fill="#c98f5e" />
        <ellipse cx="142" cy="238" rx="20" ry="11" fill="#c98f5e" />
        <ellipse
          cx="54"
          cy="196"
          rx="15"
          ry="36"
          fill="#c98f5e"
          transform="rotate(12 72 170)"
        />
        <ellipse
          cx="166"
          cy="196"
          rx="15"
          ry="36"
          fill="#c98f5e"
          transform="rotate(-12 148 170)"
        />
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
        <circle cx="86" cy="92" r="8" fill="#2b1d18" />
        <circle cx="134" cy="92" r="8" fill="#2b1d18" />
        <circle cx="88.5" cy="89.5" r="2.5" fill="#fff" />
        <circle cx="136.5" cy="89.5" r="2.5" fill="#fff" />
        <ellipse
          cx="68"
          cy="112"
          rx="11"
          ry="7"
          fill="#ff8fb3"
          opacity="0.55"
        />
        <ellipse
          cx="152"
          cy="112"
          rx="11"
          ry="7"
          fill="#ff8fb3"
          opacity="0.55"
        />

        {face === "round" && (
          <g fill="#ffffff33" stroke="#5a3a2a" strokeWidth="3">
            <circle cx="86" cy="92" r="15" />
            <circle cx="134" cy="92" r="15" />
            <path d="M101 92h18" fill="none" />
          </g>
        )}
        {face === "hearts" && (
          <g fill="#ff8fbd" fillOpacity="0.9" stroke="#d96ea0" strokeWidth="2">
            <path d={heart(86, 92)} transform="translate(0 -2) scale(1)" />
            <path d={heart(134, 92)} />
            <path d="M99 90h22" fill="none" />
          </g>
        )}
        {face === "sun" && (
          <g fill="#1d1627">
            <rect x="68" y="80" width="36" height="22" rx="9" />
            <rect x="116" y="80" width="36" height="22" rx="9" />
            <rect x="102" y="86" width="16" height="4" />
            <rect x="73" y="84" width="10" height="4" rx="2" fill="#ffffff55" />
            <rect
              x="121"
              y="84"
              width="10"
              height="4"
              rx="2"
              fill="#ffffff55"
            />
          </g>
        )}

        {neck === "bow" && (
          <g>
            <path d="M110 168L88 156V180Z" fill="#ff8fbd" />
            <path d="M110 168L132 156V180Z" fill="#ff8fbd" />
            <circle cx="110" cy="168" r="6" fill="#d96ea0" />
          </g>
        )}
        {neck === "scarf" && (
          <g fill="#8fd3ff">
            <path d="M66 156Q110 182 154 156L156 172Q110 198 64 172Z" />
            <path d="M132 176l14 38 18-6-10-34Z" fill="#6bbcf0" />
          </g>
        )}

        {hat === "party" && (
          <g>
            <path d="M84 48L110 -8L136 48Z" fill="#ff8fbd" />
            <path d="M92 32l36 0M97 20l26 0" stroke="#fff" strokeWidth="3" />
            <circle cx="110" cy="-8" r="7" fill="#ffd36e" />
          </g>
        )}
        {hat === "crown" && (
          <g fill="#ffd36e" stroke="#e8a93a" strokeWidth="2">
            <path d="M76 50L80 14L96 34L110 8L124 34L140 14L144 50Z" />
            <circle cx="110" cy="30" r="4" fill="#ff8fbd" stroke="none" />
            <circle cx="90" cy="42" r="3" fill="#8fd3ff" stroke="none" />
            <circle cx="130" cy="42" r="3" fill="#8fd3ff" stroke="none" />
          </g>
        )}
        {hat === "flowers" && (
          <g>
            {[
              [76, 52, "#ff8fbd"],
              [92, 42, "#fff"],
              [110, 38, "#c5a5ff"],
              [128, 42, "#ff8fbd"],
              [144, 52, "#fff"],
            ].map(([x, y, c], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="9" fill={c} />
                <circle cx={x} cy={y} r="3.5" fill="#ffd36e" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {groups.map((g) => (
        <div className="dress-row" key={g.name}>
          <small>{g.name}</small>
          <div className="dress-opts">
            {g.opts.map((o) => (
              <button
                key={o.k}
                className={`dress-chip ${g.val === o.k ? "on" : ""}`}
                onClick={() => g.set(g.val === o.k ? null : o.k)}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="dress-actions">
        <button className="wish-button" onClick={surprise}>
          Surprise me 🎲
        </button>
        <button className="wish-button" onClick={save}>
          Save photo 📸
        </button>
        <button className="dress-chip" onClick={clear}>
          Clear
        </button>
      </div>
    </div>
  );
}

const polaroidPhotos = [
  { src: "/memories/bestu-1.jpg", cap: "Random snap 📸", x: 4, y: 4, r: -6 },
  { src: "/memories/bestu-2.jpg", cap: "Silly us 😂", x: 36, y: 1, r: 4 },
  { src: "/memories/bestu-3.jpg", cap: "Happy day ✨", x: 66, y: 6, r: -3 },
  { src: "/memories/bestu-4.jpg", cap: "Main character 👑", x: 8, y: 40, r: 5 },
  { src: "/memories/bestu-5.jpg", cap: "Good times 🌸", x: 38, y: 36, r: -5 },
  { src: "/memories/bestu-6.jpg", cap: "Always 🫶", x: 66, y: 42, r: 3 },
];

function PolaroidWall() {
  const [pos, setPos] = useState(() =>
    polaroidPhotos.map((p, i) => ({ x: p.x, y: p.y, r: p.r, z: i + 1 })),
  );
  const top = useRef(10);
  const drag = useRef(null);
  const board = useRef(null);
  const down = (e, i) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    top.current += 1;
    drag.current = {
      i,
      sx: e.clientX,
      sy: e.clientY,
      ox: pos[i].x,
      oy: pos[i].y,
    };
    const z = top.current;
    setPos((p) => p.map((q, k) => (k === i ? { ...q, z } : q)));
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const r = board.current.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(70, d.ox + ((e.clientX - d.sx) / r.width) * 100),
    );
    const y = Math.max(
      0,
      Math.min(58, d.oy + ((e.clientY - d.sy) / r.height) * 100),
    );
    setPos((p) => p.map((q, k) => (k === d.i ? { ...q, x, y } : q)));
  };
  const up = () => {
    drag.current = null;
  };
  return (
    <div className="polaroid-wrap">
      <div className="polaroid-board" ref={board}>
        {polaroidPhotos.map((ph, i) => (
          <figure
            key={ph.src}
            className="polaroid"
            style={{
              left: `${pos[i].x}%`,
              top: `${pos[i].y}%`,
              transform: `rotate(${pos[i].r}deg)`,
              zIndex: pos[i].z,
            }}
            onPointerDown={(e) => down(e, i)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            <img src={ph.src} alt={ph.cap} draggable={false} />
            <figcaption>{ph.cap}</figcaption>
          </figure>
        ))}
      </div>
      <small>Drag the photos around ✋</small>
    </div>
  );
}

const timelineItems = [
  {
    k: "Chapter 1",
    t: "The first hello 👋",
    m: "A tiny hello that turned into a big friendship.",
  },
  {
    k: "Chapter 2",
    t: "Random snaps begin 📸",
    m: "The photos, the silly faces, the happy memories.",
  },
  {
    k: "Chapter 3",
    t: "Inside jokes unlocked 😂",
    m: "Laughing at things only the two of us understand.",
  },
  {
    k: "Chapter 4",
    t: "Late-night talks 🌙",
    m: "Long chats about everything and nothing.",
  },
  {
    k: "Chapter 5",
    t: "Far, but never apart 🫶",
    m: "Miles between us, but you are always close at heart.",
  },
  {
    k: "Today",
    t: "Your birthday 🎂",
    m: "Another chapter begins, and I am so happy to be in your story.",
  },
];

function Timeline() {
  const ref = useRef(null);
  useEffect(() => {
    const nodes = ref.current.querySelectorAll(".tl-item");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return (
    <div className="timeline" ref={ref}>
      {timelineItems.map((it) => (
        <div className="tl-item" key={it.k}>
          <div className="tl-card">
            <small>{it.k}</small>
            <h3>{it.t}</h3>
            <p>{it.m}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkyLantern() {
  const [text, setText] = useState("");
  const [lanterns, setLanterns] = useState([]);
  const [note, setNote] = useState("Write a wish and let it fly 🏮");
  const idRef = useRef(0);
  const release = () => {
    const t = (text.trim() || "A secret wish ✨").slice(0, 60);
    idRef.current += 1;
    const l = {
      id: idRef.current,
      t,
      left: 6 + Math.random() * 68,
      d: 8 + Math.random() * 3,
    };
    setLanterns((p) => [...p.slice(-7), l]);
    setText("");
    setNote("Your wish is floating up to the stars ✨");
  };
  return (
    <div className="lantern-box">
      <div className="lantern-sky">
        {lanterns.map((l) => (
          <div
            key={l.id}
            className="lantern"
            style={{ left: `${l.left}%`, "--d": `${l.d}s` }}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget)
                setLanterns((p) => p.filter((x) => x.id !== l.id));
            }}
          >
            <div className="lantern-body">🏮</div>
            <small>{l.t}</small>
          </div>
        ))}
        <div className="lantern-note">{note}</div>
      </div>
      <div className="lantern-form">
        <input
          value={text}
          maxLength={60}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && release()}
          placeholder="Type your wish…"
          aria-label="Your wish"
        />
        <button className="wish-button" onClick={release}>
          Release 🏮
        </button>
      </div>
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
            <CandleCake />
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
              <Heart size={15} /> our story
            </div>
            <h2>
              Friendship <span>timeline</span>
            </h2>
            <p className="section-intro">
              Scroll down to see our little story unfold.
            </p>
            <Timeline />
          </section>

          <section className="section">
            <div className="section-kicker">
              <Camera size={15} /> our wall
            </div>
            <h2>
              Polaroid <span>wall</span>
            </h2>
            <p className="section-intro">Move our favourite moments around.</p>
            <PolaroidWall />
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

          <section className="section dress-section">
            <div className="section-kicker">
              <Sparkles size={15} /> style the teddy
            </div>
            <h2>
              Dress up <span>Teddy</span>
            </h2>
            <p className="section-intro">
              Pick a hat, glasses and a bow, then save your teddy photo.
            </p>
            <DressUpTeddy onDone={celebrate} />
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

          <section className="section lantern-section">
            <div className="section-kicker">
              <Sparkles size={15} /> make a wish
            </div>
            <h2>
              Sky <span>lantern</span>
            </h2>
            <p className="section-intro">
              Write a wish and watch it float to the stars.
            </p>
            <SkyLantern />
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

          <section className="section ttt-section">
            <div className="section-kicker">
              <PartyPopper size={15} /> play with teddy
            </div>
            <h2>
              Tic-tac-toe <span>vs Teddy</span>
            </h2>
            <p className="section-intro">
              You are 💗, Teddy is 🧸. Can you win?
            </p>
            <TicTacToe onDone={celebrate} />
          </section>

          <section className="section fight-section">
            <div className="section-kicker">
              <PartyPopper size={15} /> a cute fight
            </div>
            <h2>
              Pillow fight <span>vs Teddy</span>
            </h2>
            <p className="section-intro">
              Smash, tickle, heal, and charge your Sparkle blast!
            </p>
            <PillowFight onDone={celebrate} />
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
