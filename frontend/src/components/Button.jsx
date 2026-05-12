const Button = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`py-2 px-6 text-white rounded-2xl transition-colors duration-300 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
