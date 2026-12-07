interface ErrorDisplayProps {
  message: string;
}

export default function ErrorDisplay({ message }: ErrorDisplayProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
      <h3 className="text-sm font-medium text-red-800">Fehler</h3>
      <p className="mt-1 text-sm text-red-700">{message}</p>
    </div>
  );
}