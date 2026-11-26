function Input({ label, placeholder, type = "text", value, onChange }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="font-semibold text-gray-700">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
  );
}

export default Input;
