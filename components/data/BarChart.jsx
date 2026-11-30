import { useRef, useEffect } from "react";

import * as d3 from "d3";
import clsx from "clsx";

export default function BarChart(props) {
  // const chartRef = useRef(null);

  const groups = props.data.map((dataPoint) => dataPoint.code);
  const lastIndex = groups.length - 1;

  // Define margins & bounds
  const margin = { top: -50, right: 30, bottom: 50, left: 55 };
  // Can we implement this through CSS instead?
  const boundsWidth = props.width - margin.right - margin.left;
  const boundsHeight = props.height - margin.top - margin.bottom;

  // X axis (months)
  const scaleX = d3
    .scaleBand()
    .domain(groups)
    .range([0, boundsWidth])
    .padding(0.3); // Space between the bars

  // Y axis (income)
  const max = d3.max(props.data.map((dataPoint) => dataPoint.value)) ?? 10;
  const scaleY = d3
    .scaleLinear()
    .domain([max * 1.5, 0])
    .range([0, boundsHeight]); // Axis goes from 0 to 200

  // Build the shapes
  const allShapes = props.data.map((dataPoint, index) => {
    const x = scaleX(dataPoint.code);
    // Protect against invalid datapoints
    if (x === undefined) {
      return null;
    }

    return (
      <g key={index}>
        <rect
          className={clsx(
            "host-income-graph-bar",
            index - lastIndex >= -1 && "host-income-graph-bar-recent",
          )}
          x={x}
          y={scaleY(dataPoint.value)}
          width={scaleX.bandwidth()}
          height={boundsHeight - scaleY(dataPoint.value)}
        />
        <text
          className="host-income-graph-label"
          x={x + scaleX.bandwidth() / 2}
          y={boundsHeight + 20}
        >
          {dataPoint.longName.substring(0, 2)}
        </text>
      </g>
    );
  });

  // Build the grid
  const grid = scaleY.ticks(5).map((value, index) => {
    return (
      <g key={index}>
        <line
          className="host-income-graph-line"
          x1={0}
          x2={boundsWidth}
          y1={scaleY(value)}
          y2={scaleY(value)}
        />
        <text
          className="host-income-graph-line-label"
          x={-40}
          y={scaleY(value)}
        >
          {value === 0 ? `$${value / 1000}` : `$${value / 1000}k`}
        </text>
      </g>
    );
  });

  return (
    <div>
      <svg width={props.width} height={props.height}>
        <g
          width={boundsWidth}
          height={boundsHeight}
          transform={`translate(${[margin.left, margin.top].join(",")})`}
        >
          {grid}
          {allShapes}
        </g>
      </svg>
    </div>
  );
}
