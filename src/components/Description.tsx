import { useTranslation } from "react-i18next";
import { Typography, useTheme } from "@mui/material";

export function Description() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <section
      style={{
        margin: "auto 20px auto 25px",
        position: "relative",
        textAlign: "center",
      }}
    >
      <Typography
        component="h1"
        variant="h4"
        sx={{ mb: 0.5, fontWeight: 800, color: theme.palette.primary.main }}
      >
        Pablo Francisco Moura
      </Typography>
      <Typography component="p" variant="subtitle1">
        {t("description.role")}
      </Typography>
      <Typography component="p" variant="body2">
        {t("description.intro")}
      </Typography>
    </section>
  );
}
