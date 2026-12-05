import Settings from "../../settings/Settings";
import Button from "../components/Button";
import Image from "../components/Image";
import List from "../components/List";

function App() {
  return (
    <div>
      <Settings />
      <Button
        hebrewText="לחצי עליי"
        englishText="Click me"
        onClick={() => alert("הכפתור נלחץ")}
      />
      <div>
        <Image
          src="https://picsum.photos/200"
          hebrewAlt="תמונה לדוגמה"
          englishAlt="Sample image"
        />
      </div>
      <List
        hebrewItems={["תפוח", "בננה", "ענבים"]}
        englishItems={["Apple", "Banana", "Grapes"]}
      />
    </div>
  );
}

export default App;