import { useState, useRef, useEffect } from "react";

import { getTransactions } from "../../api";

import Error from "../../components/Error";
import BarChart from "../../components/data/BarChart";

export default function Income() {
  const [windowDims, setWindowDims] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [transactions, setTransactions] = useState(null);
  const [chartContObj, setChartContObj] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chartContRef = useRef(null);

  const dataPoints = getDataPoints(transactions);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTransactions() {
      setLoading(true);
      try {
        const data = await getTransactions();
        setTransactions(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDimensions() {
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
        setError(err);
      }
    }

    loadDimensions();

    return () => controller.abort();
  }, [chartContRef.current, windowDims]);

  useEffect(() => {
    const controller = new AbortController();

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

  function getDataPoints(data) {
    if (data) {
      function groupTransactionsByMonth() {
        let arr = [];

        for (let i in data) {
          const date = Temporal.PlainDate.from(data[i].date);

          const monthCode = date.monthCode;
          const monthStr = date.toLocaleString("en-US", {
            calendar: date.calendarId,
            month: "long",
          });

          if (
            arr.some((month) => {
              return month.code === monthCode;
            })
          ) {
            // Add value to month total
            const updatedArr = arr.map((month) => {
              if (month.code === monthCode) {
                month.value = month.value + data[i].amount;
              }
              return month;
            });
            arr = updatedArr;
          } else {
            // If month doesn't exist, add month along with transaction value
            arr.push({
              code: monthCode,
              longName: monthStr,
              value: data[i].amount,
            });
          }
        }
        return arr;
      }

      function findTransactionsFromTimePeriod() {
        // Creates an array of transactions from a specified period, back from today's date

        const today = Temporal.PlainDate.from("2022-12-09");
        // Use static date to ensure data stays in view
        const viewPeriodDays = 30;

        const cutOff = today.subtract({ days: viewPeriodDays });

        let arr = [];

        for (let i in data) {
          const dpDate = Temporal.PlainDate.from(data[i].date);

          if (dpDate.since(cutOff).days > 0) {
            arr.push({ date: data[i].date, amount: data[i].amount });
          }
        }

        return arr;
      }

      return {
        chartData: groupTransactionsByMonth(),
        transactionList: findTransactionsFromTimePeriod(),
      };
    } else {
      return { chartData: null, transactionList: null };
    }
  }

  function PeriodDisplay() {
    return (
      <p className="period-text">
        Last <span className="period-duration">30 days</span>
      </p>
    );
  }

  function mapDataPoints(data) {
    if (data) {
      let sortedData = data.sort(function (a, b) {
        const keyA = Temporal.PlainDate.from(a.date);
        const keyB = Temporal.PlainDate.from(b.date);

        // Compare the two dates
        if (keyA.since(keyB).days > 0) return -1;
        if (keyA.since(keyB).days < 0) return 1;
        return 0;
      });

      const recentEls = sortedData.map((dp, index) => {
        return (
          <div key={index} className="host-income-recents-datapoint">
            <h3>${dp.amount}</h3>
            <p>{Temporal.PlainDate.from(dp.date).toLocaleString("en-us")}</p>
          </div>
        );
      });

      return recentEls;
    } else {
      return <p>No Transactions.</p>;
    }
  }

  if (loading) {
    return (
      <div className="van-list-container">
        <h1 aria-live="polite">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return <Error error={error} />;
  }

  return (
    <div className="host-income-container">
      <h1>Income</h1>
      <PeriodDisplay />
      <h2 className="host-period-total">$2260</h2>
      <div className="host-income-graph-container" ref={chartContRef}>
        {chartContObj && (
          <BarChart
            width={chartContObj.width}
            height={chartContObj.height}
            data={dataPoints.chartData}
          />
        )}
      </div>
      <div className="host-income-recents-header">
        <h2>Your transactions (x)</h2>
        <PeriodDisplay />
      </div>
      <div className="host-income-recents-list">
        {mapDataPoints(dataPoints.transactionList)}
      </div>
    </div>
  );
}
