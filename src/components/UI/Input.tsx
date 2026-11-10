interface InputProps {
  placeholder?: string;
  value?: string;
  id?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({
  placeholder = "Enter text",
  value,
  id,
  onChange,
}) => {
  return (
    <input
      id={id}
      type="search"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoComplete="off"
      className="w-72 max-w-full placeholder:text-[#606060] bg-black border border-[#303030] py-2 px-4 rounded-full outline-none focus:border-orange"
    />
  );
};

export default Input;
