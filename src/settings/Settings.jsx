function Settings() {
  return (
    <div>
      <h2>הגדרות</h2>

      <button>עברית / English</button>

      <button>dark / light</button>

      <div>
        <label>גודל כתב: </label>
        <input type="range" min="10" max="30" defaultValue="16" />
      </div>
    </div>
  );
}

export default Settings;