import { useMemo } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { I18nextProvider } from "react-i18next";
import App from "./App.tsx";
import i18n from "./settings/i18n.ts";
import { darkTheme, lightTheme } from "./theme";
import { usePreferencesStore } from "./store/storePreferences";

export default function Main() {
  const { mode } = usePreferencesStore();

  const theme = useMemo(
    () => (mode === "dark" ? darkTheme : lightTheme),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <I18nextProvider i18n={i18n}>
        <App />
      </I18nextProvider>
    </ThemeProvider>
  );
}
