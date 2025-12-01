const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        <div className="w-40 h-40 border-emerald-200 border-5 rounded-full" />
        <div className="w-40 h-40 border-emerald-500 border-t-5 animate-spin rounded-full absolute inset-0" />
        <div className="sr-only">Loading</div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
