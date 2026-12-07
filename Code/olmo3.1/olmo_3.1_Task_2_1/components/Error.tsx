import { ReactNode } from "react";

export default function Error({ message }: { message: string }) {
  return (
    <div className="text-red-800 text-center p-4 rounded bg-red-300">
      <strong>Fehler</strong>
      <p>{message}</p>
    </div>
  );
}