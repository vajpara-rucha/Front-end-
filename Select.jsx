export default function Select({ label, value, onChange, options }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold mb-1">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
      >
        <option value="">Select</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
