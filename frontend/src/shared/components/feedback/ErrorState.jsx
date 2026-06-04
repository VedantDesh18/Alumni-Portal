export function ErrorState({ title = "Something went wrong", message }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-4">
      <h3 className="text-sm font-semibold text-red-700">{title}</h3>
      {message ? <p className="mt-1 text-sm text-red-600">{message}</p> : null}
    </div>
  );
}
