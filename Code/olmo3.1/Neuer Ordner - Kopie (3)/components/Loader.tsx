import { useEffect, useState } from "react";

export default function Loader() {
  const [spin, setSpin] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setSpin(!spin), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-10 h-10 flex items-center justify-center bg-gray-100 border-4 border-gray-300 text-gray-700 animate-spin"></div>
  );
}