export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error">
      <p>Something went wrong: {message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
    </div>
  );
}
