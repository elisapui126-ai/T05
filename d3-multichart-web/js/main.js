// File paths (relative to index.html)
const PATHS = {
  scatter: "../public/Ex5/Ex5_TV_energy.csv",
  bar55:   "../public/Ex5/Ex5_TV_energy_55inchtv_byScreenType.csv",
  donut:   "../public/Ex5/Ex5_TV_energy_Allsizes_byScreenType.csv",
  prices:  "../public/Ex5/Ex5_ARE_Spot_Prices.csv"
};

// Load all datasets, then draw charts in the 2×2 layout
Promise.all([
  loadTVScatter(PATHS.scatter),
  loadBar55(PATHS.bar55),
  loadDonut(PATHS.donut),
  loadPricesMulti(PATHS.prices)
]).then(([tvScatter, tv55, tvAll, prices]) => {
  console.log("Rows → scatter:", tvScatter.length, "bar55:", tv55.length, "donut:", tvAll.length, "prices:", prices.length);

  drawScatterEnergyVsStar(tvScatter); // top-left
  drawPrices(prices);            // top-right
  drawBar55ByTech(tv55);              // bottom-left
  drawDonutByTech(tvAll);             // bottom-right
}).catch(err => console.error("Data load error:", err));
