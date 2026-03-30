export default function Loader({ message = 'Loading…' }) {
  return (
    <div className="loader-overlay">
      <div className="loader-spinner" />
      <p className="loader-text">{message}</p>
    </div>
  );
}
