import * as React from "react";
import TextField from "@mui/material/TextField";

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color">;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const { ["data-testid"]: dataTestId, ...restProps } = props as InputProps & {
      "data-testid"?: string;
    };

    return (
      <TextField
        type={type}
        variant="outlined"
        size="small"
        fullWidth
        className={className}
        inputRef={ref}
        slotProps={dataTestId ? { htmlInput: { "data-testid": dataTestId } } : undefined}
        {...(restProps as Record<string, unknown>)}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
