function ErrorMessage({ message, onRetry }) {
  return (
    <div className="max-w-xl mx-auto rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-center">
      <p className="text-red-600 font-medium mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="rounded-lg bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-700 transition"
      >
        Retry
      </button>
    </div>
  );
}

export default ErrorMessage;