import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 mouseShift = (u_pointer - 0.5) * 0.28;
    uv += mouseShift * 0.35;

    float t = u_time * 0.24;

    vec2 q = vec2(
      fbm(uv * 1.45 + vec2(0.0, t * 0.55)),
      fbm(uv * 1.45 + vec2(5.2, -t * 0.4))
    );

    vec2 r = vec2(
      fbm(uv * 1.7 + 3.2 * q + vec2(1.7, 9.2) + 0.18 * t),
      fbm(uv * 1.7 + 3.2 * q + vec2(8.3, 2.8) - 0.16 * t)
    );

    float f = fbm(uv * 1.25 + 2.4 * r);

    // Subtle glowing aurora ribbon intensity
    float ribbon = smoothstep(0.32, 0.88, f);
    float crest = smoothstep(0.62, 0.96, dot(r, q));

    vec3 deepBg = vec3(0.020, 0.075, 0.188);     // #051330 deep midnight navy
    vec3 cobalt = vec3(0.043, 0.302, 0.635);     // #0b4da2 Artlysoft primary
    vec3 skyGlow = vec3(0.055, 0.647, 0.914);    // #0ea5e9 sky accent
    vec3 mistCrest = vec3(0.730, 0.902, 0.992);  // #bae6fd light aura

    vec3 col = mix(deepBg, cobalt, clamp(f * 1.35, 0.0, 1.0));
    col = mix(col, skyGlow, clamp(ribbon * 0.68, 0.0, 1.0));
    col += mistCrest * crest * 0.36;

    // Gentle radial vignette to keep copy high-contrast
    float dist = length(uv);
    float vignette = smoothstep(1.45, 0.35, dist);
    col *= mix(0.68, 1.08, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function AnimatedShaderHero({
  trustBadge,
  headline,
  subtitle,
  primaryCta,
  secondaryCta,
  background = "universal",
  children,
  className = "",
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const prefersReduced = useReducedMotion();
  const isUniversal = background === "universal";

  useEffect(() => {
    if (isUniversal) return undefined;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return undefined;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return undefined;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    const startMs = performance.now();

    const updateSize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const ro = new ResizeObserver(() => {
      updateSize();
    });
    ro.observe(wrap);
    updateSize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const draw = (now) => {
      if (visible && !document.hidden) {
        const ptr = pointerRef.current;
        ptr.x += (ptr.targetX - ptr.x) * 0.06;
        ptr.y += (ptr.targetY - ptr.y) * 0.06;

        gl.viewport(0, 0, width, height);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const elapsed = prefersReduced ? 0 : (now - startMs) / 1000;
        gl.uniform2f(resLoc, width, height);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform2f(ptrLoc, ptr.x, ptr.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [isUniversal, prefersReduced]);

  const handlePointerMove = (event) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    pointerRef.current.targetX = (event.clientX - rect.left) / rect.width;
    pointerRef.current.targetY =
      1 - (event.clientY - rect.top) / rect.height;
  };

  const BadgeIcon = trustBadge?.Icon;
  const PrimaryIcon = primaryCta?.Icon;
  const SecondaryIcon = secondaryCta?.Icon;

  return (
    <section
      className={`artly-ashero-wrap ${className}`.trim()}
      aria-labelledby="journey-hero-title"
    >
      <div
        ref={wrapRef}
        className={`artly-ashero-card ${isUniversal ? "is-universal" : ""}`}
        onPointerMove={isUniversal ? undefined : handlePointerMove}
      >
        {!isUniversal ? (
          <>
            <canvas
              ref={canvasRef}
              className="artly-ashero-canvas"
              aria-hidden="true"
            />
            <div className="artly-ashero-scrim" aria-hidden="true" />
            <div className="artly-ashero-dots" aria-hidden="true" />
          </>
        ) : null}

        <div className="artly-ashero-content">
          {trustBadge ? (
            <motion.div
              className="artly-ashero-badge"
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {BadgeIcon ? (
                <BadgeIcon
                  size={15}
                  strokeWidth={2}
                  className="artly-ashero-badge-icon"
                  aria-hidden="true"
                />
              ) : null}
              <span>{trustBadge.text}</span>
            </motion.div>
          ) : null}

          <motion.h1
            id="journey-hero-title"
            className="artly-ashero-title"
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="artly-ashero-line1">{headline?.line1}</span>
            {headline?.line2 ? (
              <span className="artly-ashero-line2">{headline.line2}</span>
            ) : null}
          </motion.h1>

          {subtitle ? (
            <motion.p
              className="artly-ashero-subtitle"
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {subtitle}
            </motion.p>
          ) : null}

          {primaryCta || secondaryCta ? (
            <motion.div
              className="artly-ashero-actions"
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {primaryCta ? (
                <button
                  type="button"
                  onClick={primaryCta.onClick}
                  className="artly-ashero-btn-primary"
                >
                  <span>{primaryCta.text}</span>
                  {PrimaryIcon ? (
                    <PrimaryIcon size={16} strokeWidth={2} aria-hidden="true" />
                  ) : null}
                </button>
              ) : null}

              {secondaryCta ? (
                secondaryCta.href ? (
                  <Link
                    to={secondaryCta.href}
                    className="artly-ashero-btn-secondary"
                  >
                    <span>{secondaryCta.text}</span>
                    {SecondaryIcon ? (
                      <SecondaryIcon
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={secondaryCta.onClick}
                    className="artly-ashero-btn-secondary"
                  >
                    <span>{secondaryCta.text}</span>
                    {SecondaryIcon ? (
                      <SecondaryIcon
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                )
              ) : null}
            </motion.div>
          ) : null}

          {children ? (
            <motion.div
              className="artly-ashero-extra"
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {children}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default AnimatedShaderHero;
