type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = ({ className = "", ...props }: InputProps) => {
  return (
    <input
      {...props}
      className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    />
  );
};

export default Input;
