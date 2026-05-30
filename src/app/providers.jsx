import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "@app/store";
import { AppRoutes } from "@routes/AppRoutes";
import { ThemeProvider } from "@context/ThemeContext";

export function AppProviders() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}
