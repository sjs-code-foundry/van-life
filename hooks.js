import { useState, useEffect } from "react";

export function useResize() {
  const [windowDims, setWindowDims] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowDims({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);

    return (_) => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return windowDims;
}

export function useChartResize(chartContRef) {
  const windowSize = useResize();

  const [chartContObj, setChartContObj] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDims() {
      try {
        setTimeout(() => {
          const chartContStyle = getComputedStyle(chartContRef.current);

          function getNum(str) {
            // Snip px off end
            const numStr = str.slice(0, -2);
            // Convert to number
            return Number(numStr);
          }

          setChartContObj({
            width: getNum(chartContStyle.width),
            height: getNum(chartContStyle.height),
          });
        }, 1000);
      } catch (err) {
        console.log(err);
      }
    }

    loadDims();

    return () => controller.abort();
  }, [chartContRef.current, windowSize]);

  return chartContObj;
}
