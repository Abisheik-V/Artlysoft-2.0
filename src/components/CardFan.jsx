import { useCallback, useEffect, useId, useRef, useState } from "react";

const ARROWS = {
  side: "M6 8 C 18 2, 34 6, 30 18 C 26 28, 12 22, 20 14 C 30 6, 46 20, 52 46",
  up: "M24 50 C 30 40, 40 38, 36 30 C 32 24, 22 30, 28 22 C 34 12, 30 8, 26 4",
};

function tipTransform(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const x = n[n.length - 2];
  const y = n[n.length - 1];
  const cx = n[n.length - 4];
  const cy = n[n.length - 3];
  const a = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
  return `translate(${x} ${y}) rotate(${a + 45})`;
}

function Note({ text, place, drawKey, sc }) {
  const renderArrow = (d, flip, rot, delay) => (
    <svg
      width="56"
      height="50"
      viewBox="0 0 64 56"
      className="artly-cf-arrow-svg"
      style={{
        transform: `${flip ? "scaleX(-1) " : ""}rotate(${rot}deg)`,
      }}
      aria-hidden="true"
    >
      <path
        key={drawKey}
        d={d}
        fill="none"
        stroke="var(--cf-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: 1,
          animation: `${sc}-draw .7s ${delay}s cubic-bezier(.6,.1,.3,1) forwards`,
        }}
      />
      <path
        key={`${drawKey}h`}
        d="M0 0 l-7 -4 M0 0 l-3 -7"
        transform={tipTransform(d)}
        fill="none"
        stroke="var(--cf-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
        style={{
          opacity: 0,
          animation: `${sc}-fade .2s ${delay + 0.62}s forwards`,
        }}
      />
    </svg>
  );

  const renderLabel = (delay) => (
    <span
      key={`${drawKey}t`}
      className="artly-cf-note-label"
      style={{
        opacity: 0,
        animation: `${sc}-ink .55s ${delay}s cubic-bezier(.2,.8,.2,1) forwards`,
      }}
    >
      {text}
    </span>
  );

  if (place === 0) {
    return (
      <div className="artly-cf-note is-center" data-note>
        <div style={{ marginLeft: 44 }}>
          {renderArrow(ARROWS.up, false, 0, 0.05)}
        </div>
        <div style={{ marginTop: -4 }}>{renderLabel(0.45)}</div>
      </div>
    );
  }

  const left = place < 0;
  return (
    <div
      className={`artly-cf-note ${left ? "is-left" : "is-right"}`}
      data-note
    >
      <div style={left ? { marginLeft: -10 } : { marginRight: -10 }}>
        {renderLabel(0.1)}
      </div>
      <div style={left ? { marginLeft: 34 } : { marginRight: 34 }}>
        {renderArrow(ARROWS.side, !left, left ? 4 : -4, 0.35)}
      </div>
    </div>
  );
}

export function CardFan({
  items = [],
  initialIndex,
  autoplay = true,
  interval = 3400,
  likes = 698,
  showLikes = true,
  showDots = true,
  transparent = false,
  onChange,
  onLike,
  className = "",
  style,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sc = `cf${uid}`;
  const n = items.length;
  const start = initialIndex ?? Math.floor(n / 2);

  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(start);
  const [stageWidth, setStageWidth] = useState(960);
  const [drawGen, setDrawGen] = useState(0);

  const sim = useRef({
    pos: start,
    vel: 0,
    target: start,
    dragging: false,
    lastX: 0,
    lastT: 0,
    dragV: 0,
    moved: 0,
    hover: false,
    settled: true,
  });
  const activeRef = useRef(start);
  const onChangeRef = useRef(onChange);
  const itemsRef = useRef(items);

  useEffect(() => {
    onChangeRef.current = onChange;
    itemsRef.current = items;
  }, [onChange, items]);

  const narrow = stageWidth < 640;
  const cardW = Math.round(
    narrow
      ? Math.max(210, Math.min(255, stageWidth * 0.68))
      : Math.max(225, Math.min(315, stageWidth * 0.21))
  );
  const cardH = Math.round(cardW * 1.18);
  const topPad = narrow ? 78 : 94;
  const stageH = topPad + cardH + (narrow ? 148 : 156);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setStageWidth(el.getBoundingClientRect().width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wrapOffset = useCallback(
    (o) => {
      if (n === 0) return 0;
      let x = ((o % n) + n) % n;
      if (x > n / 2) x -= n;
      return x;
    },
    [n]
  );

  const layout = useCallback(
    (o) => {
      const a = Math.abs(o);
      const s = Math.sign(o);
      const k1 = cardW * (narrow ? 0.9 : 0.98);
      const k2 = cardW * (narrow ? 0.45 : 0.62);
      const x = s * (a <= 1 ? a * k1 : k1 + (a - 1) * k2);
      const y = Math.pow(a, 1.35) * cardW * 0.068;
      const rot = s * Math.min(a, 2.6) * 7.2;
      const scale = 1 - Math.min(a, 3) * 0.085;
      const blur = Math.max(0, a - 1.05) * 3.0;
      const gray = Math.max(0, Math.min(1, (a - 1.08) * 1.25));
      const op = a > 2.6 ? Math.max(0, 1 - (a - 2.6) * 1.6) : 1;
      return {
        x,
        y,
        rot,
        scale,
        blur,
        gray,
        op,
        z: 100 - Math.round(a * 10),
      };
    },
    [cardW, narrow]
  );

  useEffect(() => {
    if (n === 0) return undefined;
    let raf = 0;
    let last = performance.now();

    const step = (t) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      const s = sim.current;

      if (!s.dragging) {
        let d = s.target - s.pos;
        const f = 190 * d - 24 * s.vel;
        s.vel += f * dt;
        s.pos += s.vel * dt;
        d = s.target - s.pos;
        if (Math.abs(d) < 0.0005 && Math.abs(s.vel) < 0.002) {
          s.pos = s.target;
          s.vel = 0;
        }
      }

      for (let i = 0; i < n; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const o = wrapOffset(i - s.pos);
        const L = layout(o);
        el.style.transform = `translate(-50%,-50%) translate3d(${L.x.toFixed(
          2
        )}px,${L.y.toFixed(2)}px,0) rotate(${L.rot.toFixed(
          3
        )}deg) scale(${L.scale.toFixed(4)})`;
        el.style.zIndex = String(L.z);
        el.style.opacity = L.op.toFixed(3);

        const inner = el.firstElementChild;
        if (inner) {
          inner.style.filter =
            L.blur > 0.05 || L.gray > 0.02
              ? `blur(${L.blur.toFixed(2)}px) grayscale(${L.gray.toFixed(
                  2
                )}) brightness(${(1 - L.gray * 0.08).toFixed(3)})`
              : "none";
        }

        const note = el.querySelector("[data-note]");
        if (note) {
          const slot = Math.round(wrapOffset(i - s.target));
          note.style.opacity = Math.max(0, 1 - Math.abs(o - slot) * 3).toFixed(
            3
          );
          note.style.rotate = `${(-L.rot * 0.55).toFixed(2)}deg`;
        }

        el.style.pointerEvents = L.op < 0.2 ? "none" : "auto";
      }

      const r = ((Math.round(s.pos) % n) + n) % n;
      if (r !== activeRef.current && Math.abs(s.pos - Math.round(s.pos)) < 0.25) {
        activeRef.current = r;
        setActive(r);
      }

      const settled = Math.abs(s.pos - s.target) < 0.02 && !s.dragging;
      if (settled !== s.settled) {
        s.settled = settled;
        if (settled) setDrawGen((g) => g + 1);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [n, layout, wrapOffset]);

  useEffect(() => {
    const currentItem = itemsRef.current[active];
    if (currentItem) {
      onChangeRef.current?.(active, currentItem);
    }
  }, [active]);

  const go = useCallback((delta) => {
    const s = sim.current;
    s.target = Math.round(s.target) + delta;
  }, []);

  const goTo = useCallback(
    (i) => {
      if (n === 0) return;
      const s = sim.current;
      const cur = ((Math.round(s.target) % n) + n) % n;
      s.target = Math.round(s.target) + wrapOffset(i - cur);
    },
    [n, wrapOffset]
  );

  useEffect(() => {
    if (!autoplay || n === 0) return undefined;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    let vis = true;
    const io = new IntersectionObserver((entries) => {
      vis = entries[0]?.isIntersecting ?? true;
    });
    if (stageRef.current) io.observe(stageRef.current);

    const timer = window.setInterval(() => {
      const s = sim.current;
      if (vis && !s.hover && !s.dragging && !document.hidden) {
        go(1);
      }
    }, interval);

    return () => {
      window.clearInterval(timer);
      io.disconnect();
    };
  }, [autoplay, interval, go, n]);

  const onDown = (e) => {
    if (e.button !== 0) return;
    const s = sim.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.lastT = performance.now();
    s.dragV = 0;
    s.moved = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e) => {
    const s = sim.current;
    if (!s.dragging) return;
    const now = performance.now();
    const dx = e.clientX - s.lastX;
    const k = 1 / (cardW * 0.98);
    s.pos -= dx * k;
    s.moved += Math.abs(dx);
    const v = (-dx * k) / Math.max(0.001, (now - s.lastT) / 1000);
    s.dragV = s.dragV * 0.7 + v * 0.3;
    s.lastX = e.clientX;
    s.lastT = now;
  };

  const onUp = () => {
    const s = sim.current;
    if (!s.dragging) return;
    s.dragging = false;
    const proj = s.pos + Math.max(-3, Math.min(3, s.dragV * 0.22));
    s.target = Math.round(proj);
    s.vel = s.dragV * 0.6;
  };

  const onCardClick = (i) => {
    if (sim.current.moved > 6) return;
    goTo(i);
  };

  const [count, setCount] = useState(likes);
  const [liked, setLiked] = useState(false);
  const [bursts, setBursts] = useState([]);

  const handleLike = () => {
    const next = count + 1;
    setCount(next);
    setLiked(true);
    const id = Date.now();
    setBursts((prev) => prev.concat(id));
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item !== id));
    }, 1100);
    onLike?.(next);
  };

  const tilt = (e, i) => {
    if (i !== active || sim.current.dragging) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - py) * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--sh", "1");
  };

  const untilt = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--sh", "0");
  };

  const css = `
@keyframes ${sc}-draw{to{stroke-dashoffset:0}}
@keyframes ${sc}-fade{to{opacity:1}}
@keyframes ${sc}-ink{from{opacity:0;transform:translateY(4px) rotate(-2deg);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes ${sc}-pop{0%{transform:scale(1)}30%{transform:scale(1.35)}60%{transform:scale(.92)}100%{transform:scale(1)}}
@keyframes ${sc}-burst{0%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(0) scale(.6);opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(-34px) scale(0);opacity:0}}
@keyframes ${sc}-float{0%{transform:translate(-50%,0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translate(calc(-50% + var(--dx)),-70px) scale(1.1);opacity:0}}
@keyframes ${sc}-roll{from{transform:translateY(60%);opacity:0}to{transform:none;opacity:1}}
`;

  return (
    <div
      className={`${sc} artly-cf-root ${transparent ? "is-transparent" : ""} ${className}`}
      style={style}
      role="region"
      aria-roledescription="carousel"
      aria-label="Artlysoft partnership advantages"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <style>{css}</style>

      <div
        ref={stageRef}
        className="artly-cf-stage"
        style={{ height: stageH }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={() => {
          sim.current.hover = true;
        }}
        onPointerLeave={() => {
          sim.current.hover = false;
          onUp();
        }}
      >
        <div
          className="artly-cf-track-wrap"
          style={{ top: topPad, height: cardH }}
        >
          {items.map((it, i) => {
            const slot = Math.round(wrapOffset(i - active));
            const front = narrow ? slot === 0 : Math.abs(slot) <= 1;
            const bezelRadius = Math.round(cardW * 0.11);
            const innerRadius = Math.round(cardW * 0.08);

            return (
              <div
                key={it.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="artly-cf-card"
                style={{ width: cardW, height: cardH, top: "50%" }}
                onClick={() => onCardClick(i)}
                aria-label={it.label ?? it.note}
                aria-current={i === active ? "true" : undefined}
              >
                <div
                  className="artly-cf-tilt"
                  style={{ borderRadius: bezelRadius }}
                  onPointerMove={(e) => tilt(e, i)}
                  onPointerLeave={untilt}
                >
                  <div
                    className="artly-cf-inner"
                    style={{ borderRadius: innerRadius }}
                  >
                    {it.content}
                    <div className="artly-cf-sheen" aria-hidden="true" />
                  </div>
                </div>

                {front && (
                  <Note
                    text={it.note}
                    place={slot}
                    drawKey={`${it.id}-${drawGen}-${slot}`}
                    sc={sc}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {showDots && (
        <div className="artly-cf-dots">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              aria-label={`Show ${it.label ?? it.note}`}
              onClick={() => goTo(i)}
              className={`artly-cf-dot ${i === active ? "is-active" : ""}`}
            />
          ))}
        </div>
      )}

      {showLikes && (
        <button
          type="button"
          onClick={handleLike}
          aria-label={`Like · ${count}`}
          className="artly-cf-like-btn"
        >
          <span className="artly-cf-like-icon-wrap">
            {bursts.map((b) => (
              <span key={b} className="artly-cf-burst-layer" aria-hidden="true">
                {Array.from({ length: 10 }, (_, k) => (
                  <span
                    key={k}
                    className="artly-cf-burst-dot"
                    style={{
                      background: k % 2 ? "var(--cf-heart)" : "#ffb547",
                      "--a": `${k * 36}deg`,
                      animation: `${sc}-burst .7s cubic-bezier(.2,.8,.2,1) forwards`,
                    }}
                  />
                ))}
                {[-14, 6, 18].map((dx, k) => (
                  <svg
                    key={`h${k}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    className="artly-cf-float-heart"
                    style={{
                      "--dx": `${dx}px`,
                      animation: `${sc}-float 1s ${k * 0.08}s ease-out forwards`,
                      opacity: 0,
                    }}
                  >
                    <path
                      d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.6 5c2.1 0 3.6 1.1 5.4 3 1.8-1.9 3.3-3 5.4-3C21 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21z"
                      fill="var(--cf-heart)"
                    />
                  </svg>
                ))}
              </span>
            ))}

            <svg
              key={count}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              style={{
                animation: liked
                  ? `${sc}-pop .5s cubic-bezier(.2,.8,.2,1)`
                  : undefined,
              }}
            >
              <path
                d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.6 5c2.1 0 3.6 1.1 5.4 3 1.8-1.9 3.3-3 5.4-3C21 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21z"
                fill={liked ? "var(--cf-heart)" : "none"}
                stroke={liked ? "var(--cf-heart)" : "var(--cf-tx)"}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="artly-cf-like-count-mask">
            <span
              key={count}
              className="artly-cf-like-count"
              style={{
                animation: liked
                  ? `${sc}-roll .35s cubic-bezier(.2,.8,.2,1)`
                  : undefined,
              }}
            >
              {count.toLocaleString()}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export default CardFan;
