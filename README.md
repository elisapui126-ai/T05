# D3 Multi-Chart Web Project

This project demonstrates the use of D3.js to create multiple types of charts on a single webpage. The charts included are a scatter plot, donut chart, bar chart, and line chart, each rendered using separate JavaScript files for modularity and clarity.

## Project Structure

```
d3-multichart-web
├── public
│   ├── index.html        # Main HTML document
│   └── styles.css       # Styles for the webpage
├── src
│   ├── scatterPlot.js    # Code for the scatter plot
│   ├── donutChart.js     # Code for the donut chart
│   ├── barChart.js       # Code for the bar chart
│   ├── lineChart.js      # Code for the line chart
│   └── utils.js          # Utility functions
├── package.json          # npm configuration file
└── README.md             # Project documentation
```

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd d3-multichart-web
   ```

2. **Install dependencies**:
   Make sure you have Node.js installed. Then run:
   ```
   npm install
   ```

3. **Run the project**:
   You can use a local server to serve the `public` directory. For example, you can use `http-server`:
   ```
   npx http-server public
   ```

4. **Open your browser**:
   Navigate to `http://localhost:8080` (or the port specified by your server) to view the charts.

## Chart Descriptions

- **Scatter Plot**: Displays energy consumption against star ratings, allowing for visual analysis of the relationship between these two variables.

- **Donut Chart**: Represents the distribution of energy consumption across different screen technologies, providing insights into which technologies are more energy-efficient.

- **Bar Chart**: Focuses on energy consumption data specifically for 55-inch TVs, making it easy to compare values across different models.

- **Line Chart**: Illustrates the trend of spot power prices from 1998 to 2024, helping to visualize changes over time.

## Additional Notes

- Ensure that the data used for the charts is properly formatted and accessible by the respective JavaScript files.
- Modify the styles in `styles.css` to customize the appearance of the charts and layout as needed.

For any issues or contributions, please refer to the project's issue tracker or contact the maintainer.