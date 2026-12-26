// Decorative illustrations, independent of the research measurements.
window.portfolioFigures = (() => {
  const series = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join("");
  const figure = svg => `<svg viewBox="0 0 480 300" fill="none" aria-hidden="true">${svg}</svg>`;

  // Project cross-sections of a twisted ring onto the drawing plane.
  function ring() {
    const { sin, cos, PI } = Math;
    const section = (i) => {
      const t = 2 * PI * i / 156;
      const r = 94 + 15 * cos(3 * t);
      const width = 42 + 13 * sin(3 * t + 0.5);
      const x = r * cos(t), y = r * sin(t);
      const z = 37 * sin(2 * t + 0.45);
      const path = series(80, j => {
        const a = 2 * PI * j / 80;
        const u = width * cos(a), v = 51 * sin(a);
        const px = x + u * cos(t) - v * sin(t) * 0.58;
        const py = y + u * sin(t) + v * cos(t) * 0.58;
        return `${j ? "L" : "M"}${px.toFixed(2)} ${(py * .65 - (z + v) * .75).toFixed(2)}`;
      });
      return `<path d="${path}Z" stroke="hsl(${226 + 9 * cos(t)} 98% ${52 + 11 * sin(t)}%)"/>`;
    };
    return figure(`<g transform="translate(231 134) rotate(-18) scale(.93)" stroke-width="1.15" opacity=".97">${series(156, section)}</g>`);
  }

  // A stack of isometric plates. Keep stroke widths independent of the projection.
  function assembly() {
    const grid = series(11, i => `<path d="M${i * 10} 0v100M0 ${i * 10}h100"/>`);
    function plate(y, face, edge, detail) {
      return `<g transform="translate(240 ${y})" stroke="#27344c" stroke-linejoin="round">
        <path d="M-113 0v9L0 66l113-57V0" fill="${edge}"/>
        <path d="M0 57v9L113 9V0Z" fill="#23324f" opacity=".27"/>
        <path d="M0-57 113 0 0 57-113 0Z" fill="${face}"/>
        <g transform="matrix(1.13 .57 -1.13 .57 0 -57)">
          <g stroke="#607699" stroke-width=".54" opacity=".54">${grid}</g>
          ${detail}
        </g>
      </g>`;
    }
    const guides = series(4, i => {
      const x = [127,240,353,240][i], y = [0,-57,0,57][i];
      return `<path d="M${x} ${60+y}v179" stroke="#5b7098" stroke-dasharray="3 4"/>`;
    });
    const blocks = series(9, i => `<rect x="${16 + i % 3 * 24}" y="${16 + Math.floor(i/3) * 24}" width="20" height="20" fill="${i === 4 ? '#294bff' : '#eef2ff'}" stroke-width=".82"/>`);
    return figure(`
      <g stroke-linejoin="round">
        ${guides}
        ${plate(208, "#e3e9f6", "#afbbd0", blocks)}
        ${plate(146, "#f4f7ff", "#bcc9e3", `<rect x="14" y="14" width="72" height="72" fill="#c4d2ff" fill-opacity=".6" stroke="#2352ff" stroke-dasharray="4 2"/>`)}
        <g fill="#2246ff" stroke="#1434cc">
          <path d="M194 111v31l46 23v-31Z"/>
          <path d="M240 134v31l46-23v-31Z" fill="#112bab"/>
          <path d="M194 111l46-23 46 23-46 23Z" fill="#6282ff"/>
        </g>
        ${plate(83, "#ffffffdc", "#d3def3", `<rect x="30" y="30" width="40" height="40" fill="#3156ff" fill-opacity=".12" stroke="#2649ff"/>`)}
        ${series(4, i => `<circle cx="${[154,240,326,240][i]}" cy="${[83,40,83,126][i]}" r="3.4" fill="#2446ff"/>`)}
      </g>`);
  }
  return {ring: ring(), assembly: assembly()};
})();
