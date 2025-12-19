type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
};

const Select = ({ value, onChange, options }: SelectProps) => {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
