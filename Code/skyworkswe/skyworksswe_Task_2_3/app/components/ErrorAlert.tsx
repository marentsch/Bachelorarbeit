interface ErrorAlertProps {
  message: string;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => {
  return (
    <div className="bg-red-100 border-red-400 text-red-700 p-4 rounded relative" role="alert">
      <span className="block sm:inline">{message}</span>
    </div>
  );
};

export default ErrorAlert;