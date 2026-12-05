import { useSelector, useDispatch } from "react-redux";
import {
  toggleLanguage,
  toggleTheme,
  changeFontSize,
  resetSettings,
} from "./settingsSlice";

function Settings() {
  const { language, theme, fontSize } = useSelector((state) => state.settings);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>הגדרות</h2>

      <button onClick={() => dispatch(toggleLanguage())}>עברית / English</button>

      <button onClick={() => dispatch(toggleTheme())}>dark / light</button>

      <div>
        <label>גודל כתב: </label>
        <input
          type="range"
          min="10"
          max="30"
          value={fontSize}
          onChange={(e) => dispatch(changeFontSize(Number(e.target.value)))}
        />
      </div>

      <button onClick={() => dispatch(resetSettings())}>איפוס</button>

      <p>שפה: {language === "he" ? "עברית" : "English"}</p>
      <p>ערכת עיצוב: {theme}</p>
      <p>גודל כתב: {fontSize}</p>
    </div>
  );
}

export default Settings;