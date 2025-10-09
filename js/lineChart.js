// js/lineChart.js
// Single-line chart styled like the scatter (light plot + soft grids)

function drawPrices(raw) {
  // ----- Parse -----
  const targetCol = "Average Price (notTas-Snowy)";
  const rows = raw.map(d => ({
    year: +d.Year ?? +d.year,
    value: +d[targetCol]
  })).filter(d => Number.isFinite(d.year) && Number.isFinite(d.value));

  // ----- Dimensions -----
  const width  = CHART.width;
  const height = CHART.height;
  const margin = { top: 28, right: 48, bottom: 52, left: 70 }; // extra right so label fits
  const iw = width  - margin.left - margin.right;
  const ih = height - margin.top  - margin.bottom;

  // ----- SVG (white background for light style) -----
  const svg = d3.select("#chart-line").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("background", "#ffffff");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // ----- SCALES -----
  const years = rows.map(d => d.year);
  const xPad = 0.15; // small padding so end label not cut off
  const x = d3.scaleLinear()
    .domain([d3.min(years) - xPad, d3.max(years) + xPad])
    .range([0, iw]);

  const y = d3.scaleLinear()
    .domain([0, Math.ceil(d3.max(rows, d => d.value) / 10) * 10]).nice()
    .range([ih, 0]);

  // ----- GRID + AXES (light style like scatter) -----
  const gridColor = "#000";
  const gridOpacity = 0.08;

  const xAxis = ax => ax
    .attr("transform", `translate(0,${ih})`)
    .call(d3.axisBottom(x).ticks(12).tickFormat(d3.format("d")))
    .call(gx => gx.selectAll(".tick line")
      .clone().attr("y2", -ih)
      .attr("stroke", gridColor)
      .attr("stroke-opacity", gridOpacity));

  const yAxis = ax => ax
    .call(d3.axisLeft(y).ticks(10))
    .call(gy => gy.selectAll(".tick line")
      .clone().attr("x2", iw)
      .attr("stroke", gridColor)
      .attr("stroke-opacity", gridOpacity));

  g.append("g").call(xAxis);
  g.append("g").call(yAxis);

  g.selectAll(".domain, .tick line").attr("stroke", "#555");
  g.selectAll(".tick text").attr("fill", "#333");

  // ----- AXIS LABELS -----
  svg.append("text")
    .attr("x", margin.left + iw / 2)
    .attr("y", height - 12)
    .attr("text-anchor", "middle")
    .attr("fill", "#333")
    .text("Year");

  svg.append("text")
    .attr("x", margin.left - 8)
    .attr("y", margin.top - 10)
    .attr("text-anchor", "start")
    .attr("fill", "#333")
    .text("Price ($ per megawatt hour)");

  // ----- LINE -----
  const line = d3.line()
    .x(d => x(d.year))
    .y(d => y(d.value))
    .curve(d3.curveMonotoneX);

  const strokeColor = "#5A7DBA"; // same blue as scatter dots
  g.append("path")
    .datum(rows)
    .attr("fill", "none")
    .attr("stroke", strokeColor)
    .attr("stroke-width", 2.5)
    .attr("d", line);

  // ----- END LABEL -----
  const last = rows[rows.length - 1];
  if (last) {
    const offset = 18; // move label a bit further right
    const xPos = Math.min(x(last.year) + offset, iw - 4); // clamp inside plot
    g.append("text")
      .attr("x", xPos)
      .attr("y", y(last.value))
      .attr("dy", "0.35em")
      .attr("fill", strokeColor)
      .style("font-weight", 600)
      .style("font-size", "13px")
      .text("Average");
  }
};

