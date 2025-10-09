// Shared sizes, margins, and a color scale used by all charts
window.CHART = {
  width: 600,
  height: 420,
  margin: { top: 32, right: 24, bottom: 40, left: 56 },
  innerWidth()  { return this.width  - this.margin.left - this.margin.right; },
  innerHeight() { return this.height - this.margin.top  - this.margin.bottom; }
};

// A consistent categorical palette for screen technologies & line series
window.COLOR = {
  techScale: d3.scaleOrdinal()
    .domain(["LCD","LED","OLED","QLED","PLASMA","MINI-LED","MICRO-LED","OTHER"])
    .range(["#60a5fa","#22c55e","#f59e0b","#ef4444","#a78bfa","#10b981","#f97316","#94a3b8"])
};

