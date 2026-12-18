type ErrorAlertProps = {
  message: string;
};

export default function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div
      role="alert"
      className="my-3 rounded border border-red-300 bg-red-100 p-3 text-red-700 dark:bg-red-950 dark:text-red-200"
    >
      {message}
    </div>
  );
}