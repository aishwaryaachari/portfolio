import { PropsWithChildren, useEffect, useRef } from "react";
import "./styles/Landing.css";

const PORTRAIT_SRC = "/images/aishu-hero-portrait.webp";

interface EyeConfig {
  o: [number, number];
  c: [number, number];
  r: number;
  s: [number, number][];
}

const EYE_CONFIGS: EyeConfig[] = [
  {
    o: [305, 248],
    c: [46, 40],
    r: 16.5,
    s: [
      [16, 50],
      [19, 40],
      [25, 32],
      [33, 26],
      [43, 24],
      [53, 27],
      [63, 36],
      [70.5, 44.5],
      [62, 48],
      [52, 55],
      [42, 58.5],
      [33, 60],
      [25, 57],
    ],
  },
  {
    o: [418, 205],
    c: [38, 42],
    r: 17.5,
    s: [
      [11, 64],
      [11, 52],
      [16, 42],
      [24, 33],
      [34, 27],
      [45, 24.5],
      [56, 25],
      [66, 30],
      [65, 38],
      [59, 48],
      [50, 56],
      [40, 60.5],
      [28, 63],
      [17, 65],
    ],
  },
];

const VERTEX_SHADER =
  "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}";

const FRAGMENT_SHADER = `precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 m;
void main(){
 vec2 px=v*vec2(860.,941.);
 /* head weight: 1 on the face and hair, fading to 0 at the shoulders */
 float w=1.-smoothstep(.55,1.25,length((px-vec2(430.,240.))/vec2(330.,300.)));
 float a=-m.x*.11*w;vec2 o=vec2(465.,455.),d=px-o;
 vec2 q=o+mat2(cos(a),sin(a),-sin(a),cos(a))*d-vec2(m.x*22.,m.y*16.)*w;
 gl_FragColor=texture2D(t,q/vec2(860.,941.));
}`;

const Landing = ({ children }: PropsWithChildren) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    let cancelled = false;
    let rafId = 0;
    let mx = 0;
    let my = 0;
    let px = window.innerWidth * 0.33;
    let py = 183;
    let last = -1e9;

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      px = e.clientX;
      py = e.clientY;
      last = performance.now();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;

      const gl = cv.getContext("webgl");
      if (!gl) {
        const ctx2d = cv.getContext("2d");
        ctx2d?.drawImage(img, 0, 0);
        return;
      }

      const compileShader = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        return shader;
      };

      const program = gl.createProgram();
      const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!program || !vs || !fs) return;

      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );
      const loc = gl.getAttribLocation(program, "a");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

      const uMouse = gl.getUniformLocation(program, "m");

      const eyes = EYE_CONFIGS.map((e) => {
        const k = document.createElement("canvas");
        k.width = k.height = 80;
        const g = k.getContext("2d");
        return { ...e, k, g };
      });

      const disc = (
        g: CanvasRenderingContext2D,
        x: number,
        y: number,
        r: number,
        fill: string | CanvasGradient
      ) => {
        g.fillStyle = fill;
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fill();
      };

      const paint = (
        e: (typeof eyes)[number],
        ox: number,
        oy: number
      ) => {
        const g = e.g;
        if (!g) return;
        const x = e.c[0] + ox;
        const y = e.c[1] + oy;
        const r = e.r;

        g.drawImage(img, e.o[0], e.o[1], 80, 80, 0, 0, 80, 80);
        g.save();
        g.beginPath();
        e.s.forEach((q) => g.lineTo(q[0], q[1]));
        g.closePath();
        g.clip();

        const w = g.createLinearGradient(0, 22, 0, 64);
        w.addColorStop(0, "#8d827f");
        w.addColorStop(0.45, "#e9e5e4");
        w.addColorStop(1, "#fbf8f6");
        g.fillStyle = w;
        g.fillRect(0, 0, 80, 80);

        disc(g, x, y, r, "#1c0804");
        const iris = g.createRadialGradient(x, y + r * 0.6, 1, x, y, r);
        iris.addColorStop(0, "#a44a14");
        iris.addColorStop(0.6, "#6b2a0c");
        iris.addColorStop(1, "#3a1406");
        disc(g, x, y, r - 1.8, iris);
        disc(g, x, y - 1, r * 0.52, "#080202");
        disc(g, x + 3.5, y - 7, 3.6, "#fff");
        disc(g, x - 5.5, y - 4.5, 1.8, "#dfe6ee");

        /* shadow from the upper lid */
        g.strokeStyle = "rgba(15,4,2,.75)";
        g.lineWidth = 5;
        g.lineJoin = "round";
        g.beginPath();
        e.s.slice(0, 8).forEach((q) => g.lineTo(q[0], q[1]));
        g.stroke();
        g.restore();

        gl.texSubImage2D(
          gl.TEXTURE_2D,
          0,
          e.o[0],
          e.o[1],
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          e.k
        );
      };

      let ix = 0;
      let iy = 0;

      const draw = (t: number) => {
        if (cancelled) return;
        const idle = last < 0;
        const gx = idle ? Math.sin(t / 1100) * 0.6 : mx;
        const gy = idle ? Math.sin(t / 1700) * 0.35 : my;

        let tx = 0;
        let ty = 0;
        if (!idle) {
          const b = cv.getBoundingClientRect();
          const dx = px - (b.left + b.width * 0.47);
          const dy = py - (b.top + b.height * 0.285);
          const n = Math.hypot(dx, dy) + 60;
          tx = (dx / n) * 11;
          ty = (dy / n) * (dy < 0 ? 6 : 8);
        } else {
          tx = gx * 8;
          ty = gy * 4;
        }

        ix += (tx - ix) * 0.25;
        iy += (ty - iy) * 0.25;
        eyes.forEach((e) => paint(e, ix, iy));

        gl.uniform2f(uMouse, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        rafId = requestAnimationFrame(draw);
      };

      rafId = requestAnimationFrame(draw);
    };

    img.src = PORTRAIT_SRC;

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <section className="landing-section hero" id="landingDiv">
      <div className="glow g1" aria-hidden="true"></div>
      <div className="glow g2" aria-hidden="true"></div>
      <div className="glow g3" aria-hidden="true"></div>
      <div className="landing-container">
        <canvas
          id="c"
          ref={canvasRef}
          width={860}
          height={941}
          role="img"
          aria-label="Illustrated woman with long curly hair and a black blazer"
        />
        <div className="intro">
          <small>Hello! I'm</small>
          <h1>
            Aishwarya
            <br />
            Achari
          </h1>
        </div>
        <div className="role">
          <small>Frontend &amp; Full-Stack</small>
          <div className="words">
            <b>Developer</b>
            <b>Data Analyst</b>
          </div>
        </div>
        <div className="social">
          <a
            href="https://github.com/aishwaryaachari/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/aishwaryaachari/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 9h4v12H3zM5 3a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 3zm5 6h3.8v1.7c.5-1 1.8-2 3.8-2 4 0 4.4 2.6 4.4 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" />
            </svg>
          </a>
        </div>
      </div>
      {children}
    </section>
  );
};

export default Landing;
