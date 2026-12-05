import { useSelector } from "react-redux";

function Button({ hebrewText, englishText, onClick }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const style = {
    backgroundColor: theme === "dark" ? "#222" : "#eee",
    color: theme === "dark" ? "#fff" : "#000",
    fontSize: `${fontSize}px`,
  };

  return (
    <button onClick={onClick} style={style}>
      {language === "he" ? hebrewText : englishText}
    </button>
  );
}

export default Button;