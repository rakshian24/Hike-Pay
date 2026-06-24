type InputFieldProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  helperText?: string;
  prefix?: string;
  suffix?: string;
  allowNegative?: boolean;
  allowDecimal?: boolean;
};

export default function InputField({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  prefix,
  suffix,
  allowNegative = false,
  allowDecimal = false,
}: InputFieldProps) {
  const sanitizeValue = (rawValue: string) => {
    let cleanedValue = rawValue;

    if (allowDecimal) {
      cleanedValue = cleanedValue.replace(/[^\d.-]/g, "");
    } else {
      cleanedValue = cleanedValue.replace(/[^\d-]/g, "");
    }

    if (!allowNegative) {
      cleanedValue = cleanedValue.replace(/-/g, "");
    } else {
      cleanedValue = cleanedValue.replace(/(?!^)-/g, "");
    }

    if (allowDecimal) {
      const [integerPart, ...decimalParts] = cleanedValue.split(".");

      cleanedValue =
        decimalParts.length > 0
          ? `${integerPart}.${decimalParts.join("")}`
          : integerPart;
    } else {
      cleanedValue = cleanedValue.replace(/\./g, "");
    }

    return cleanedValue;
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = sanitizeValue(event.target.value);

    if (
      sanitizedValue === "" ||
      sanitizedValue === "-" ||
      sanitizedValue === "." ||
      sanitizedValue === "-."
    ) {
      onChange(0);
      return;
    }

    const nextValue = Number(sanitizedValue);

    if (Number.isNaN(nextValue)) {
      onChange(0);
      return;
    }

    if (!allowNegative && nextValue < 0) {
      onChange(0);
      return;
    }

    onChange(nextValue);
  };

  const inputMode = allowDecimal ? "decimal" : "numeric";

  const pattern = allowDecimal
    ? allowNegative
      ? "-?[0-9]*[.]?[0-9]*"
      : "[0-9]*[.]?[0-9]*"
    : allowNegative
      ? "-?[0-9]*"
      : "[0-9]*";

  return (
    <label className="field">
      <span className="field-label">{label}</span>

      <div className="input-wrapper">
        {prefix ? <span className="input-affix">{prefix}</span> : null}

        <input
          type="text"
          inputMode={inputMode}
          pattern={pattern}
          value={value === 0 ? "" : String(value)}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="done"
        />

        {suffix ? <span className="input-affix">{suffix}</span> : null}
      </div>

      {helperText ? <span className="helper-text">{helperText}</span> : null}
    </label>
  );
}
