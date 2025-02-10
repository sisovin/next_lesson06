export default function BlogLayout({ children }) {
  return (
    <div className="p-6 pb-10 sm:p-6 font-[family-name:var(--font-geist-sans)] bg-black text-white">
      <div className="mb-8">{children}</div>
    </div>
  );
}
