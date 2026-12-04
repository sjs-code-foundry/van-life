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
  const margin = { top: 30, right: 50, bottom: 30, left: 60 };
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
      .padding(0.2);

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
              x={-10}
              dy="0.32em"
              textAnchor="end"
              fontSize={12}
              fill="#475569"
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
            <text x={xScale(100) + 10} dy="0.32em" fontSize={12} fill="#475569">
              {d.percent}%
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
      x={0}
      y={yScale(d.rating)}
      width={xScale(100)}
      height={yScale.bandwidth()}
      fill="#b9b9b9"
      rx={3}
    />
  ));

  // Data bars
  const dataBars = percentages.map((d) => (
    <rect
      key={d.rating}
      x={0}
      y={yScale(d.rating)}
      width={xScale(d.percent)}
      height={yScale.bandwidth()}
      fill="#3b82f6"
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
