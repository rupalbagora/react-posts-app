function ErrorState({ message, onRetry }) {
  return (
    <div className="text-center mt-20">
      <h2 className="text-red-500 text-xl font-bold">{message}</h2>

      <button
        onClick={onRetry}
        className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Retry
      </button>
    </div>
  );
}

export default ErrorState;
