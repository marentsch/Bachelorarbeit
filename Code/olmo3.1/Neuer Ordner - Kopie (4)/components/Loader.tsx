import React from "react";

export default function Loader() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-600 text-white font-bold text-4xl animate-spin h-12 w-12 mx-auto">
      <span>Loading...</span>
    </div>
  );
}