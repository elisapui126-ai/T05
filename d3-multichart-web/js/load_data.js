// Helper to read the four CSV files with the exact headers you showed.

// 1) Scatter: Ex5/Ex5_TV_energy.csv
// cols: brand, en_tec, screensize, energy_con, star2, count
const loadTVScatter = (path) =>
  d3.csv(path, d => ({
    brand: d.brand,
    tech: d.screen_tech,
    size_cm: +d.screensize,
    avg_power: +d.energy_consumpt,
    star: +d.star2,
    count: +d.count
  }));

// 2) Bar: Ex5/Ex5_TV_energy_55inchtv_byScreenType.csv
// cols: Screen_Tec, Mean(Labelled energy consumption (kWh/year))
const loadBar55 = (path) =>
  d3.csv(path, d => ({
    tech: d.Screen_Tech,
    mean_kwh: +d["Mean(Labelled energy consumption (kWh/year))"]
  }));

// 3) Donut: Ex5/Ex5_TV_energy_Allsizes_byScreenType.csv
// cols: Screen_Tec, Mean(Labelled energy consumption (kWh/year))
const loadDonut = (path) =>
  d3.csv(path, d => ({
    tech: d.Screen_Tech,
    mean_kwh: +d["Mean(Labelled energy consumption (kWh/year))"]
  }));

// 4) Line: Ex5/Ex5_ARE_Spot_Prices.csv
// cols: Year, Queensland, New South Wales, Victoria ($ p, South Aust, Tasmania (:
//       Snowy ($ p, Average Price (notTas-Snowy)
const loadPricesMulti = (path) =>
  d3.csv(path, d3.autoType).then(rows => {
    // Normalize "Year" key to lower-case field 'year' for easier access
    rows.forEach(r => { r.year = +r.Year; });
    return rows;
  });
