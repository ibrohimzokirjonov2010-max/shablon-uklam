/* eslint-disable */
// @ts-nocheck
// Shisha ustun ichida aylanayotgan atlas. Bitta toʻrtburchak va kichik shader, kutubxonasiz.
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D tex; uniform vec2 size; uniform float turn; out vec4 o;
void main(){
  bool wide = size.x > size.y;
  float d = wide ? size.y : size.x;
  float x = (wide ? gl_FragCoord.y : gl_FragCoord.x) / d * 2. - 1.;
  float y = (wide ? gl_FragCoord.x : gl_FragCoord.y) / d;
  float z = sqrt(max(1. - x * x, 0.));
  float in_ = clamp(x / .9, -1., 1.);                       // ichki mato silindri, tashqarisi shisha
  float bend = in_ * mix(1., .93, z);
  vec2 uv = vec2(asin(clamp(bend, -1., 1.)) / 6.28318 + turn, y / 3.14159) * (wide ? .62 : 1.);
  vec3 c = texture(tex, uv).rgb;
  float shade = .34 + .74 * pow(sqrt(max(1. - in_ * in_, 0.)), .75);
  c *= shade * mix(1., .9, smoothstep(-.2, 1., x));
  float rim = smoothstep(.86, .97, abs(x));
  c = mix(c, mix(vec3(.62, .68, .86), vec3(.93, .95, 1.), z * 2.), rim * .8);
  float a = smoothstep(.2, 0., abs(x + .52)), b = smoothstep(.05, 0., abs(x - .7)), e = smoothstep(.03, 0., abs(x + .8));
  c += a * a * .34 + b * .3 + e * .22;                       // shisha ustidagi yaltirash
  o = vec4(c, 1.);
}`;

/** `src`: an address or a promise of one. Returns what stops it. */
export function pole(box, src) {
  let gone = false; const offs = [() => { gone = true; }], stop = () => offs.forEach(fn => fn());
  const cv = box.querySelector('canvas'), gl = cv.getContext('webgl2', { antialias: false, alpha: false });
  if (!gl) { cv.remove(); return stop; }
  const img = new Image();
  img.onload = () => {
    if (gone) return;
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(pr, sh); }
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const uSize = gl.getUniformLocation(pr, 'size'), uTurn = gl.getUniformLocation(pr, 'turn');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let seen = false, raf = 0;
    const draw = t => {
      raf = 0;
      gl.uniform2f(uSize, cv.width, cv.height); gl.uniform1f(uTurn, still.matches ? 0 : (t / 14000) % 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (seen && !gone && !still.matches && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && !gone) raf = requestAnimationFrame(draw); };
    const sizer = new ResizeObserver(() => {
      const k = Math.min(devicePixelRatio || 1, 2), w = Math.round(box.clientWidth * k), h = Math.round(box.clientHeight * k);
      if (w && h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); kick(); }
    });
    sizer.observe(box);
    const watcher = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    watcher.observe(box);
    document.addEventListener('visibilitychange', kick);
    offs.push(() => { cancelAnimationFrame(raf); sizer.disconnect(); watcher.disconnect(); document.removeEventListener('visibilitychange', kick); gl.getExtension('WEBGL_lose_context')?.loseContext(); });
  };
  Promise.resolve(src).then(one => { if (!gone) img.src = one; });
  return stop;
}
