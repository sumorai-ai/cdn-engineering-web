import * as React from "react";
import { cn } from "@/lib/utils";

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    error?: string;
    options: { value: string; label: string }[];
    placeholder?: string;
  }
>(({ className, label, error, id, options, placeholder, ...props }, ref) => {
  const selectId = id || props.name;
  return (
    <div className="flex flex-col gap-space-2">
      {label && (
        <label
          htmlFor={selectId}
          className="text-small font-semibold text-gray-800"
        >
          {label}
          {props.required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          "h-12 rounded-radius-sm border border-gray-200 bg-gray-100 px-4 text-body text-gray-800 transition-colors duration-200 appearance-none",
          "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238B95A3%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat",
          "focus:border-blue-500 focus:border-2 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-error border-2",
          className
        )}
        ref={ref}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${selectId}-error` : undefined}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p
          id={`${selectId}-error`}
          className="text-small font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
});
Select.displayName = "Select";

export { Select };
