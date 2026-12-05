import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./common/app/App";
import { store } from "./common/app/store";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);