export default function InputField({
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}) {
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className="block">
      <Tag
        name={name}
        type={textarea ? undefined : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={textarea ? 4 : undefined}
        required
        className="w-full px-3 py-2 bg-white outline-none text-sm resize-none placeholder:text-[#a8a397] focus:bg-[#fff8e7] transition-colors"
        style={{
          borderBottom: textarea ? "" : "2px solid #2b2b2b",
        }}
      />
    </div>
  );
}
