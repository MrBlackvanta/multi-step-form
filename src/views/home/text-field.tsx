type TextFieldProps = React.ComponentProps<"input"> & {
  name: string;
  label: string;
  error?: string;
};

export default function TextField({
  name,
  label,
  error,
  ...props
}: TextFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div>
      <div className="flex justify-between gap-2 text-body-s/3.5 sm:text-body-m/4">
        <label htmlFor={name}>{label}</label>
        {error && (
          <p id={errorId} className="font-bold text-strawberry-red">
            {error}
          </p>
        )}
      </div>
      <input
        id={name}
        name={name}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error && errorId}
        className="mt-0.75 v-field sm:mt-2"
        {...props}
      />
    </div>
  );
}
