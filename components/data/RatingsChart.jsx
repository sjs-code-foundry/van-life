import { useMemo } from "react";

import * as d3 from "d3";

export default function RatingsChart(props) {
  function getPercentages(data) {
    const total = data
      .map((dp) => dp.value)
      .reduce((partialSum, a) => partialSum + a, 0);

    return data.map((dp) => {
      const percent = (dp.value / total) * 100;
      return { rating: dp.rating, percent: percent };
    });
  }

  const percentages = getPercentages(props.data);

  // Define margins and bounds
  const margin = { top: 0, right: 50, bottom: 0, left: 50 };
  const boundsWidth = props.width - margin.right - margin.left;
  const boundsHeight = props.height - margin.top - margin.bottom;

  const { xScale, yScale } = useMemo(() => {
    // X Axis - Ratings percentage count
    const x = d3.scaleLinear().domain([0, 100]).nice().range([0, boundsWidth]);

    // Y Axis - Ratings
    const y = d3
      .scaleBand()
      .domain(percentages.map((d) => d.rating))
      .range([0, boundsHeight])
      .padding(0.8);

    return {
      xScale: x,
      yScale: y,
    };
  }, [percentages, boundsWidth, boundsHeight]);

  // Build axes
  const leftYAxis = (
    <g>
      {percentages.map((d) => {
        const yPos = (yScale(d.rating) || 0) + yScale.bandwidth() / 2;
        return (
          <g key={d.rating} transform={`translate(0, ${yPos})`}>
            <text
              className="host-star-chart-label"
              x={-10}
              dy="0.32em"
              textAnchor="end"
            >
              {d.rating}
            </text>
          </g>
        );
      })}
    </g>
  );

  const rightYAxis = (
    <g>
      {percentages.map((d) => {
        const yPos = (yScale(d.rating) || 0) + yScale.bandwidth() / 2;
        return (
          <g key={d.rating} transform={`translate(0, ${yPos})`}>
            <text
              className="host-star-chart-label"
              x={xScale(100) + 10}
              dy="0.32em"
              textAnchor="start"
            >
              {d.percent ? Math.round(d.percent * 10) / 10 : 0}%
            </text>
          </g>
        );
      })}
    </g>
  );

  // Tracks for data bars
  const horizontalBars = percentages.map((d) => (
    <rect
      key={d.rating}
      className="host-star-chart-track"
      x={0}
      y={yScale(d.rating)}
      width={xScale(100)}
      height={yScale.bandwidth()}
      rx={3}
    />
  ));

  // Data bars
  const dataBars = percentages.map((d) => (
    <rect
      key={d.rating}
      className="host-star-chart-bar"
      x={0}
      y={yScale(d.rating)}
      width={xScale(d.percent)}
      height={yScale.bandwidth()}
      rx={3}
    />
  ));

  return (
    <div>
      <svg width={props.width} height={props.height}>
        <g
          width={boundsWidth}
          height={boundsHeight}
          transform={`translate(${[margin.left, margin.top].join(",")})`}
        >
          {leftYAxis}
          {horizontalBars}
          {dataBars}
          {rightYAxis}
        </g>
      </svg>
    </div>
  );
}
