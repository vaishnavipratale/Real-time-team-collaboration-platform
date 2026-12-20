import React from "react";

type LoaderProps = {
  message?: string;
};

const Loader: React.FC<LoaderProps> = ({
  message = "Loading workspace...",
}) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[rgb(var(--app-bg))]/85 backdrop-blur-xs">
      <div className="ui-brand-gradient grid h-12 w-12 animate-pulse place-items-center rounded-2xl text-lg font-bold text-white shadow-md">
        N
      </div>
      <p className="text-sm font-medium ui-text-muted">{message}</p>
    </div>
  );
};

export default Loader;
