export default function ThreeDText({ children, className = "" }) {
  return (
    <h1
      className={`font-titan-one tracking-wide ${className}`}
      style={{
        textShadow: `
    1px 1px 0 #f5c527,
    2px 2px 0 #d4ab20,
    3px 3px 0 #b4911a
    `,
      }}
    >
      {children}
    </h1>
  );
}
