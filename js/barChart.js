// js/barChart.js
// Vertical bars (LCD, LED, OLED) — light plot, soft grids, clean labels

function drawBar55ByTech(raw) {
  // Expect { tech, mean_kwh } from loadBar55()
  const data = raw
    .map(d => ({ tech: d.tech, value: +d.mean_kwh }))
    .filter(d => d.tech && Number.isFinite(d.value));

  // Sort by value ascending (LCD, LED, OLED will keep natural order if equal)
  data.sort((a, b) => d3.ascending(a.value, b.value));

  // --- dimensions (same feel as scatter/line)
  const width  = CHART.width;
  const height = CHART.height;
  const margin = { top: 28, right: 28, bottom: 56, left: 70 };
  const iw = width  - margin.left - margin.right;
  const ih = height - margin.top  - margin.bottom;

  // --- svg (white plot background)
  const svg = d3.select("#chart-bar").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("background", "#ffffff");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // --- scales (vertical bars)
  const x = d3.scaleBand()
    .domain(data.map(d => d.tech))
    .range([0, iw])
    .padding(0.25);

  const y = d3.scaleLinear()
    .domain([0, Math.ceil(d3.max(data, d => d.value) / 10) * 10]).nice()
    .range([ih, 0]);

  // --- soft gridlines (like scatter/line)
  const gridColor = "#000";
  const gridOpacity = 0.08;

  const xAxis = ax => ax
    .attr("transform", `translate(0,${ih})`)
    .call(d3.axisBottom(x))
    .call(gx => gx.selectAll(".tick line")
      .clone()
      .attr("y2", -ih)
      .attr("stroke", gridColor)
      .attr("stroke-opacity", gridOpacity));

  const yAxis = ax => ax
    .call(d3.axisLeft(y))
    .call(gy => gy.selectAll(".tick line")
      .clone()
      .attr("x2", iw)
      .attr("stroke", gridColor)
      .attr("stroke-opacity", gridOpacity));

  g.append("g").call(xAxis);
  g.append("g").call(yAxis);

  g.selectAll(".domain, .tick line").attr("stroke", "#555");
  g.selectAll(".tick text").attr("fill", "#333");

  // --- bars (single, muted green like your P2 reference)
  const barFill = "#79AFA3";

  g.selectAll("rect.bar")
    .data(data)
    .join("rect")
      .attr("class", "bar")
      .attr("x", d => x(d.tech))
      .attr("y", d => y(d.value))
      .attr("width", x.bandwidth())
      .attr("height", d => ih - y(d.value))
      .attr("fill", barFill)
      .attr("rx", 2);

  // --- value labels (above bars; only if there’s space)
  const fmt = d3.format(".0f");
  const labelOffset = 6;

  g.selectAll("text.value")
    .data(data)
    .join("text")
      .attr("class", "value")
      .attr("x", d => x(d.tech) + x.bandwidth() / 2)
      .attr("y", d => y(d.value) - labelOffset)
      .attr("text-anchor", "middle")
      .attr("fill", "#333")
      .style("font-size", "12px")
      .text(d => `${fmt(d.value)} kWh/yr`);

  // --- axis titles
  svg.append("text")
    .attr("x", margin.left + iw / 2)
    .attr("y", height - 14)
    .attr("text-anchor", "middle")
    .attr("fill", "#333")
    .text('Screen Technology');

  svg.append("text")
    .attr("x", margin.left - 8)
    .attr("y", margin.top - 10)
    .attr("text-anchor", "start")
    .attr("fill", "#333")
    .text("Mean Energy Consumption (kWh/year)");
}


