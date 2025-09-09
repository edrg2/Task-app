import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux"; // Redux
import { ThemeProvider } from "@mui/material/styles"; // MUI 樣式
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App.jsx";
import store from "./store/store.js";
import theme from "./utils/theme.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <App />
        <Toaster
          position="bottom-center"
          containerStyle={{ bottom: 80 }}
          toastOptions={{
            // duration: 3000,
            // style: {
            //   background: "#363636",
            //   color: "#fff",
            // },

            success: {
              duration: 3000,
              style: {
                background: "#ABF59E",
                color: "#fff",
              },
            },

            error: {
              duration: 3000,
              style: {
                background: "#F59894",
                color: "#fff",
              },
            },
          }}
        />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
