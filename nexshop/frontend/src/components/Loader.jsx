import React from "react";

const Loader = ({ full }) => (
  <div
    className={`flex items-center justify-center ${
      full ? "min-h-[60vh]" : "py-16"
    }`}
  >
    <div className="w-10 h-10 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

export default Loader;
