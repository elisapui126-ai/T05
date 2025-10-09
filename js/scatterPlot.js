// js/scatterPlot.js
function drawScatterEnergyVsStar(raw) {
  const data = raw.map(d => ({
    star: +d.star,
    kwh:  +d.avg_power,   // energy_con (kWh/year)
  })).filter(d => Number.isFinite(d.star) && Number.isFinite(d.kwh));

  // ---- sizes (slightly larger left/bottom margins like P1) ----
  const width  = CHART.width;
  const height = CHART.height;
  const margin = { top: 28, right: 28, bottom: 52, left: 70 };
  const iw = width - margin.left - margin.right;
  const ih = height - margin.top - margin.bottom;

  const svg = d3.select("#chart-scatter").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("background", "#ffffff");

  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  // ---- SCALES ----
  const xMin = d3.min(data, d => d.star);
  const xMax = d3.max(data, d => d.star);
  const xPad = 0.1;                            // pad both sides
  const x = d3.scaleLinear()
    .domain([Math.floor(xMin) - xPad, Math.ceil(xMax) + xPad]) // ensures 8.0 points are fully visible
    .range([0, iw]);

  const yMaxTrue = d3.max(data, d => d.kwh);   // use TRUE max (shows ~2600 if present)
  const y = d3.scaleLinear()
    .domain([0, Math.ceil(yMaxTrue / 100) * 100])
    .range([ih, 0]);

  // ---- GRID + AXES (light theme) ----
  const gridColor = "#000";
  const gridOpacity = 0.08;

  const xAxis = gAx => gAx
    .attr("transform", `translate(0,${ih})`)
    .call(d3.axisBottom(x).ticks(12).tickFormat(d3.format(".1f")))
    .call(g => g.selectAll(".tick line").clone()
      .attr("y2", -ih).attr("stroke", gridColor).attr("stroke-opacity", gridOpacity));

  const yAxis = gAx => gAx
    .call(d3.axisLeft(y).ticks(10).tickFormat(d3.format(",")))
    .call(g => g.selectAll(".tick line").clone()
      .attr("x2", iw).attr("stroke", gridColor).attr("stroke-opacity", gridOpacity));

  g.append("g").call(xAxis);
  g.append("g").call(yAxis);
  g.selectAll(".domain, .tick line").attr("stroke", "#555");
  g.selectAll(".tick text").attr("fill", "#333");

  // ---- CLIP (expand by radius so edge points aren't shaved) ----
  const r = 3.5;
  g.append("defs").append("clipPath").attr("id", "clip-scatter")
    .append("rect").attr("x", -r).attr("y", -r).attr("width", iw + 2*r).attr("height", ih + 2*r);

  // ---- POINTS (single color) ----
  const pointColor = "#5A7DBA";
  g.append("g").attr("clip-path", "url(#clip-scatter)")
    .selectAll("circle").data(data).join("circle")
      .attr("cx", d => x(d.star))
      .attr("cy", d => y(d.kwh))
      .attr("r", r)
      .attr("fill", pointColor)
      .attr("fill-opacity", 0.6);

  // ---- TITLES ----
  svg.append("text")
    .attr("x", margin.left + iw / 2).attr("y", height - 12)
    .attr("text-anchor", "middle").attr("fill", "#333")
    .text("Star Rating (Energy Efficiency)");

  svg.append("text")
    .attr("x", margin.left - 8).attr("y", margin.top - 10)
    .attr("text-anchor", "start").attr("fill", "#333")
    .text("Energy Consumption (kWh)");
}



