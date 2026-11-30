export default function PeriodDisplay({ prefix }) {
  return (
    <div className="period-text">
      {prefix ? (
        <p>
          {prefix} last <span className="period-duration">30 days</span>
        </p>
      ) : (
        <p>
          Last <span className="period-duration">30 days</span>
        </p>
      )}
    </div>
  );
}
