import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";

export function Description() {
  const { t } = useTranslation();

  return (
    <section
      style={{
        margin: "auto 20px auto 25px",
        position: "relative",
        textAlign: "center",
      }}
    >
      <Typography component="h1" variant="h4" sx={{ mb: 0.5 }}>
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
