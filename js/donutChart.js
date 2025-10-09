// js/donutChart.js
// Donut with percentages on slices + legend on the right.

function drawDonutByTech(raw) {
  // Expect { tech, mean_kwh } from loadDonut()
  const data = raw
    .map(d => ({ tech: d.tech, value: +d.mean_kwh }))
    .filter(d => d.tech && Number.isFinite(d.value));

  // --- dimensions
  const width  = CHART.width;
  const height = CHART.height;
  const margin = { top: 12, right: 12, bottom: 12, left: 12 };
  const w = width  - margin.left - margin.right;
  const h = height - margin.top  - margin.bottom;

  // leave space on the right for legend
  const legendW = 160;
  const rOuter = Math.min(w - legendW, h) / 2;
  const rInner = rOuter * 0.58;

  // --- svg
  const svg = d3.select("#chart-donut").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("background", "#ffffff");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left + (w - legendW) / 2}, ${margin.top + h/2})`);

  // --- color palette (LCD, LED, OLED)
  const color = d3.scaleOrdinal()
    .domain(["LCD", "LED", "OLED"])
    .range(["#3B6EA5", "#EA8C2F", "#4A9A45"]);

  // --- pie + arcs
  const pie = d3.pie()
    .value(d => d.value)
    .sort(null)
    .padAngle(0.015);

  const arc = d3.arc()
    .innerRadius(rInner)
    .outerRadius(rOuter)
    .cornerRadius(8);

  const arcLabel = d3.arc()
    .innerRadius((rInner + rOuter) / 2)
    .outerRadius((rInner + rOuter) / 2);

  const total = d3.sum(data, d => d.value);
  const pct = v => d3.format(".0%")(v);

  // --- slices
  const slices = g.selectAll("g.slice")
    .data(pie(data))
    .join("g")
    .attr("class", "slice");

  slices.append("path")
    .attr("d", arc)
    .attr("fill", d => color(d.data.tech))
    .attr("stroke", "#ffffff")
    .attr("stroke-width", 4);

  // --- percentages inside arcs (hide if too small)
  slices.append("text")
    .attr("transform", d => `translate(${arcLabel.centroid(d)})`)
    .attr("text-anchor", "middle")
    .attr("dy", "0.35em")
    .attr("fill", "#111")
    .style("font-weight", 700)
    .text(d => {
      const p = (d.endAngle - d.startAngle) / (2 * Math.PI);
      return p < 0.06 ? "" : pct(p);  // hide labels <6% to avoid clutter
    });

  // --- legend (right side)
  const legendX = margin.left + (w - legendW) + 20;
  const legendY = margin.top + 10;

  const legend = svg.append("g")
    .attr("transform", `translate(${legendX}, ${legendY})`);

  const legendRows = data.map(d => {
    const p = d.value / total;
    return { tech: d.tech, value: d.value, pct: pct(p) };
  });

  const rowH = 18;
  legendRows.forEach((row, i) => {
    const y = i * rowH;
    legend.append("rect")
      .attr("x", 0).attr("y", y + 2).attr("width", 12).attr("height", 12)
      .attr("rx", 2)
      .attr("fill", color(row.tech));
    legend.append("text")
      .attr("x", 18).attr("y", y + 12)
      .attr("fill", "#333").attr("font-size", 12)
      .text(`${row.tech} — ${d3.format(".0f")(row.value)} kWh/yr`);
  });
}

