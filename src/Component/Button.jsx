function Button({ children }) {
  return (
    <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-cyan-600">
      {children}
    </button>
  );
}

export default Button;