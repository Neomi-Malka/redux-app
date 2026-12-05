import { useSelector } from "react-redux";

function List({ hebrewItems, englishItems }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const items = language === "he" ? hebrewItems : englishItems;

  const style = {
    color: theme === "dark" ? "#fff" : "#000",
    backgroundColor: theme === "dark" ? "#222" : "#eee",
    fontSize: `${fontSize}px`,
  };

  return (
    <ul style={style}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default List;