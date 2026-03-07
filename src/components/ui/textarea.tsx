import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    error?: string;
  }
>(({ className, label, error, id, ...props }, ref) => {
  const textareaId = id || props.name;
  return (
    <div className="flex flex-col gap-space-2">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-small font-semibold text-gray-800"
        >
          {label}
          {props.required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(
          "min-h-[120px] rounded-radius-sm border border-gray-200 bg-gray-100 px-4 py-3 text-body text-gray-800 placeholder:text-gray-400 transition-colors duration-200 resize-y",
          "focus:border-blue-500 focus:border-2 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-error border-2",
          className
        )}
        ref={ref}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        {...props}
      />
      {error && (
        <p
          id={`${textareaId}-error`}
          className="text-small font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
