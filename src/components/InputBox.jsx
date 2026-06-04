function InputBox({ value, onChange }) {
  return (
    <textarea
      rows="6"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type your text in English..."
      className="w-full border border-gray-300 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default InputBox;