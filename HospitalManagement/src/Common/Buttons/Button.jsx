function CommonButton({
  text,
  onClick,
  bgColor = "bg-blue-600",
  hoverColor = "hover:bg-blue-700",
  textColor = "text-white",
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 ${bgColor} ${hoverColor} ${textColor} py-2 rounded-lg text-sm`}
    >
      {text}
    </button>
  );
}

export default CommonButton;