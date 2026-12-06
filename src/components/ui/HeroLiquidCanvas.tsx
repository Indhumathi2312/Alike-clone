"use client";

import { useEffect, useRef, useState } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroLiquidCanvasProps {
  slides: readonly HeroSlide[];
  index: number;
  coverX?: number;
  coverY?: number;
  intro?: boolean;
  priority?: boolean;
  duration?: number;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;

  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uProgress;
  uniform vec2 uResolution;
  uniform vec2 uTexture1Size;
  uniform vec2 uTexture2Size;
  uniform vec2 uCoverPosition;
  uniform float uGlobalIntensity;
  uniform float uSpeedMultiplier;
  uniform float uDistortionStrength;
  uniform float uColorEnhancement;
  uniform float uGlassRefractionStrength;
  uniform float uGlassChromaticAberration;
  uniform float uGlassBubbleClarity;
  uniform float uGlassEdgeGlow;
  uniform float uGlassLiquidFlow;

  varying vec2 vUv;

  vec2 getCoverUV(vec2 uv, vec2 textureSize) {
    vec2 safeTextureSize = max(textureSize, vec2(1.0));
    vec2 s = uResolution / safeTextureSize;
    float scale = max(s.x, s.y);
    vec2 scaledSize = safeTextureSize * scale;
    vec2 offset = (uResolution - scaledSize) * uCoverPosition;
    return (uv * uResolution - offset) / scaledSize;
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(noise(i), noise(i + vec2(1.0, 0.0)), f.x),
      mix(noise(i + vec2(0.0, 1.0)), noise(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  vec3 enhanceColor(vec3 color) {
    float amount = clamp((uColorEnhancement - 1.0) * 0.5, -0.4, 0.7);
    return mix(color, color * 1.2, amount);
  }

  vec4 glassEffect(vec2 uv, float progress) {
    float glassStrength = 0.08 * uGlassRefractionStrength * uDistortionStrength * uGlobalIntensity;
    float chromaticAberration = 0.02 * uGlassChromaticAberration * uGlobalIntensity;
    float waveDistortion = 0.025 * uDistortionStrength;
    float clearCenterSize = 0.3 * uGlassBubbleClarity;
    float surfaceRipples = 0.004 * uDistortionStrength;
    float liquidFlow = 0.015 * uGlassLiquidFlow * uSpeedMultiplier;

    vec2 center = vec2(0.5);
    vec2 p = uv * uResolution;
    vec2 uv1 = getCoverUV(uv, uTexture1Size);
    vec2 uv2 = getCoverUV(uv, uTexture2Size);
    float maxRadius = length(uResolution) * 0.85;
    float bubbleRadius = progress * maxRadius;
    vec2 sphereCenter = center * uResolution;

    float dist = length(p - sphereCenter);
    float normalizedDist = dist / max(bubbleRadius, 0.001);
    vec2 direction = dist > 0.0 ? (p - sphereCenter) / dist : vec2(0.0);
    float inside = smoothstep(bubbleRadius + 3.0, bubbleRadius - 3.0, dist);
    float distanceFactor = smoothstep(clearCenterSize, 1.0, normalizedDist);
    float time = progress * 5.0 * uSpeedMultiplier;

    vec2 liquidSurface = vec2(
      smoothNoise(uv * 100.0 + time * 0.3),
      smoothNoise(uv * 100.0 + time * 0.2 + 50.0)
    ) - 0.5;
    liquidSurface *= surfaceRipples * distanceFactor;

    vec2 distortedUV = uv2;
    if (inside > 0.0) {
      vec2 flowDirection = normalize(direction + vec2(sin(time), cos(time * 0.7)) * 0.3);
      distortedUV -= flowDirection * glassStrength * pow(distanceFactor, 1.5);
      float wave1 = sin(normalizedDist * 22.0 - time * 3.5);
      float wave2 = sin(normalizedDist * 35.0 + time * 2.8) * 0.7;
      float wave3 = sin(normalizedDist * 50.0 - time * 4.2) * 0.5;
      distortedUV -= direction * ((wave1 + wave2 + wave3) / 3.0) * waveDistortion * distanceFactor + liquidSurface;
      distortedUV += vec2(
        sin(time + normalizedDist * 10.0),
        cos(time * 0.8 + normalizedDist * 8.0)
      ) * liquidFlow * distanceFactor * inside;
    }

    vec4 newImg;
    if (inside > 0.0) {
      float aberrationOffset = chromaticAberration * pow(distanceFactor, 1.2);
      float r = texture2D(uTexture2, distortedUV + direction * aberrationOffset * 1.2).r;
      float g = texture2D(uTexture2, distortedUV + direction * aberrationOffset * 0.2).g;
      float b = texture2D(uTexture2, distortedUV - direction * aberrationOffset * 0.8).b;
      newImg = vec4(r, g, b, 1.0);
    } else {
      newImg = texture2D(uTexture2, uv2);
    }

    float rim = smoothstep(0.95, 1.0, normalizedDist) * (1.0 - smoothstep(1.0, 1.01, normalizedDist));
    newImg.rgb += rim * 0.08 * (1.0 - smoothstep(0.8, 1.0, progress)) * uGlassEdgeGlow * uGlobalIntensity;
    newImg.rgb = enhanceColor(newImg.rgb);

    if (progress > 0.95) {
      newImg = mix(newImg, texture2D(uTexture2, uv2), (progress - 0.95) / 0.05);
    }

    return mix(texture2D(uTexture1, uv1), newImg, inside);
  }

  void main() {
    gl_FragColor = glassEffect(vUv, uProgress);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Failed to create WebGL shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${info}`);
  }
  return shader;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function decodeImg(img: HTMLImageElement): Promise<HTMLImageElement> {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve(img);
  return img.decode().then(() => img);
}

interface TextureEntry {
  texture: WebGLTexture;
  width: number;
  height: number;
}

export function HeroLiquidCanvas({
  slides,
  index,
  coverX = 0.5,
  coverY = 0.5,
  intro = false,
  priority = false,
  duration = 1250,
  className = "",
}: HeroLiquidCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const targetIndexRef = useRef(index);
  const transitionFnRef = useRef<(nextIndex: number) => void>((nextIndex) => {
    targetIndexRef.current = nextIndex;
  });

  useEffect(() => {
    targetIndexRef.current = index;
    transitionFnRef.current(index);
  }, [index]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const fallbackImg = imgRef.current;
    if (!container || !canvas || !fallbackImg || slides.length === 0) return;

    let destroyed = false;
    let rafId = 0;
    let animating = false;
    let queuedIndex = -1;
    let currentIndex = Math.min(
      Math.max(targetIndexRef.current, 0),
      slides.length - 1
    );
    let resizeObserver: ResizeObserver | null = null;

    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let textures: TextureEntry[] = [];

    let uTexture1Loc: WebGLUniformLocation | null = null;
    let uTexture2Loc: WebGLUniformLocation | null = null;
    let uProgressLoc: WebGLUniformLocation | null = null;
    let uResolutionLoc: WebGLUniformLocation | null = null;
    let uTex1SizeLoc: WebGLUniformLocation | null = null;
    let uTex2SizeLoc: WebGLUniformLocation | null = null;

    const renderFrame = (tex1Idx: number, tex2Idx: number, progress: number) => {
      if (!gl || !program || destroyed) return;
      const t1 = textures[tex1Idx];
      const t2 = textures[tex2Idx];
      if (!t1 || !t2) return;

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t1.texture);
      gl.uniform1i(uTexture1Loc, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, t2.texture);
      gl.uniform1i(uTexture2Loc, 1);

      gl.uniform1f(uProgressLoc, progress);
      gl.uniform2f(uTex1SizeLoc, t1.width, t1.height);
      gl.uniform2f(uTex2SizeLoc, t2.width, t2.height);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const snapTo = (idx: number) => {
      currentIndex = idx;
      renderFrame(idx, idx, 0);
    };

    const runTransition = (fromIdx: number, toIdx: number, onDone: () => void) => {
      animating = true;
      const start = performance.now();

      const step = (now: number) => {
        if (destroyed) return;
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - t) ** 3;
        renderFrame(fromIdx, toIdx, eased);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
          return;
        }
        rafId = 0;
        animating = false;
        onDone();
      };

      rafId = requestAnimationFrame(step);
    };

    const transitionTo = (nextIdx: number) => {
      if (textures.length === 0) {
        targetIndexRef.current = nextIdx;
        return;
      }
      const clamped = Math.min(Math.max(nextIdx, 0), textures.length - 1);
      if (animating) {
        queuedIndex = clamped;
        return;
      }
      if (clamped === currentIndex) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        snapTo(clamped);
        return;
      }

      runTransition(currentIndex, clamped, () => {
        snapTo(clamped);
        if (queuedIndex >= 0 && queuedIndex !== currentIndex) {
          const pending = queuedIndex;
          queuedIndex = -1;
          transitionTo(pending);
        } else {
          queuedIndex = -1;
        }
      });
    };

    const playIntro = () => {
      if (
        textures.length === 0 ||
        animating ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      runTransition(currentIndex, currentIndex, () => {
        snapTo(currentIndex);
        if (queuedIndex >= 0 && queuedIndex !== currentIndex) {
          const pending = queuedIndex;
          queuedIndex = -1;
          transitionTo(pending);
        } else {
          queuedIndex = -1;
        }
      });
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };

    const handleContextRestored = () => {
      setWebglFailed(false);
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    (async () => {
      try {
        const initialSrc = slides[currentIndex]?.src;
        const firstImg =
          initialSrc && fallbackImg.getAttribute("src") === initialSrc
            ? await decodeImg(fallbackImg)
            : await loadImage(initialSrc);

        const loadedImages = await Promise.all(
          slides.map((s) =>
            s.src === initialSrc ? Promise.resolve(firstImg) : loadImage(s.src)
          )
        );
        if (destroyed) return;

        const context =
          canvas.getContext("webgl2", { antialias: false, alpha: false }) ??
          canvas.getContext("webgl", { antialias: false, alpha: false });
        if (!context) throw new Error("WebGL unavailable");
        gl = context;

        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        program = gl.createProgram();
        if (!program) throw new Error("Failed to create WebGL program");
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(
            `WebGL link error: ${gl.getProgramInfoLog(program)}`
          );
        }
        gl.useProgram(program);

        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );
        const aPosition = gl.getAttribLocation(program, "aPosition");
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

        uTexture1Loc = gl.getUniformLocation(program, "uTexture1");
        uTexture2Loc = gl.getUniformLocation(program, "uTexture2");
        uProgressLoc = gl.getUniformLocation(program, "uProgress");
        uResolutionLoc = gl.getUniformLocation(program, "uResolution");
        uTex1SizeLoc = gl.getUniformLocation(program, "uTexture1Size");
        uTex2SizeLoc = gl.getUniformLocation(program, "uTexture2Size");

        gl.uniform2f(
          gl.getUniformLocation(program, "uCoverPosition"),
          coverX,
          coverY
        );
        gl.uniform1f(gl.getUniformLocation(program, "uGlobalIntensity"), 1.0);
        gl.uniform1f(gl.getUniformLocation(program, "uSpeedMultiplier"), 1.0);
        gl.uniform1f(
          gl.getUniformLocation(program, "uDistortionStrength"),
          1.0
        );
        gl.uniform1f(gl.getUniformLocation(program, "uColorEnhancement"), 1.0);
        gl.uniform1f(
          gl.getUniformLocation(program, "uGlassRefractionStrength"),
          1.0
        );
        gl.uniform1f(
          gl.getUniformLocation(program, "uGlassChromaticAberration"),
          0.0
        );
        gl.uniform1f(
          gl.getUniformLocation(program, "uGlassBubbleClarity"),
          1.0
        );
        gl.uniform1f(gl.getUniformLocation(program, "uGlassEdgeGlow"), 1.0);
        gl.uniform1f(gl.getUniformLocation(program, "uGlassLiquidFlow"), 1.0);

        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

        textures = loadedImages.map((img) => {
          const tex = gl!.createTexture();
          if (!tex) throw new Error("Failed to create WebGL texture");
          gl!.bindTexture(gl!.TEXTURE_2D, tex);
          gl!.texParameteri(
            gl!.TEXTURE_2D,
            gl!.TEXTURE_MIN_FILTER,
            gl!.LINEAR
          );
          gl!.texParameteri(
            gl!.TEXTURE_2D,
            gl!.TEXTURE_MAG_FILTER,
            gl!.LINEAR
          );
          gl!.texParameteri(
            gl!.TEXTURE_2D,
            gl!.TEXTURE_WRAP_S,
            gl!.CLAMP_TO_EDGE
          );
          gl!.texParameteri(
            gl!.TEXTURE_2D,
            gl!.TEXTURE_WRAP_T,
            gl!.CLAMP_TO_EDGE
          );
          gl!.texImage2D(
            gl!.TEXTURE_2D,
            0,
            gl!.RGBA,
            gl!.RGBA,
            gl!.UNSIGNED_BYTE,
            img
          );
          return {
            texture: tex,
            width: img.naturalWidth || 1,
            height: img.naturalHeight || 1,
          };
        });

        const resize = () => {
          if (!gl || destroyed) return;
          const rect = container.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const cssW = Math.max(1, Math.floor(rect.width));
          const cssH = Math.max(1, Math.floor(rect.height));
          canvas.width = Math.max(1, Math.floor(cssW * dpr));
          canvas.height = Math.max(1, Math.floor(cssH * dpr));
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform2f(uResolutionLoc, cssW, cssH);
          renderFrame(currentIndex, currentIndex, 0);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        resize();

        const startIdx = Math.min(
          Math.max(targetIndexRef.current, 0),
          textures.length - 1
        );
        snapTo(startIdx);
        transitionFnRef.current = transitionTo;
        setWebglReady(true);

        if (targetIndexRef.current !== startIdx) {
          transitionTo(targetIndexRef.current);
        } else if (intro) {
          playIntro();
        }
      } catch {
        if (!destroyed) {
          setWebglFailed(true);
          setWebglReady(false);
        }
      }
    })();

    return () => {
      destroyed = true;
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      resizeObserver?.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      transitionFnRef.current = (nextIdx) => {
        targetIndexRef.current = nextIdx;
      };
      if (gl) {
        for (const entry of textures) {
          gl.deleteTexture(entry.texture);
        }
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [slides, coverX, coverY, intro, duration]);

  const activeSlide = slides[index] ?? slides[0];
  const showCanvas = webglReady && !webglFailed;

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {/* Raw img element is required for synchronous WebGL texture upload */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={activeSlide?.src}
        alt={showCanvas ? "" : activeSlide?.alt ?? ""}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        className="absolute inset-0 size-full max-w-none object-cover"
        style={{ objectPosition: `${coverX * 100}% ${coverY * 100}%` }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden={!activeSlide?.alt || !showCanvas ? true : undefined}
        aria-label={showCanvas && activeSlide?.alt ? activeSlide.alt : undefined}
        className={`absolute inset-0 size-full transition-opacity duration-300 ${
          showCanvas ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
