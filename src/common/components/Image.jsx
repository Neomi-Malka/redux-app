import { useSelector } from "react-redux";

function Image({ src, hebrewAlt, englishAlt }) {
  const { language, theme } = useSelector((state) => state.settings);

  const style = {
    border: `4px solid ${theme === "dark" ? "#222" : "#ccc"}`,
    width: "200px",
  };

  return (
    <img
      src={src}
      alt={language === "he" ? hebrewAlt : englishAlt}
      style={style}
    />
  );
}

export default Image;