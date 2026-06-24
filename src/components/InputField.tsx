type InputFieldProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  helperText?: string;
  prefix?: string;
  suffix?: string;
  allowNegative?: boolean;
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
}: InputFieldProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = Number(event.target.value);

    if (!allowNegative && nextValue < 0) {
      onChange(0);
      return;
    }

    onChange(Number.isNaN(nextValue) ? 0 : nextValue);
  };

  return (
    <label className="field">
      <span className="field-label">{label}</span>

      <div className="input-wrapper">
        {prefix ? <span className="input-affix">{prefix}</span> : null}

        <input
          type="number"
          value={value === 0 ? "" : value}
          onChange={handleChange}
          placeholder={placeholder}
        />

        {suffix ? <span className="input-affix">{suffix}</span> : null}
      </div>

      {helperText ? <span className="helper-text">{helperText}</span> : null}
    </label>
  );
}
