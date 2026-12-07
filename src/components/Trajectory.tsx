import { Subtitle } from "./Subtitle";
import { useTranslation } from "react-i18next";
import { Box, Typography, useTheme } from "@mui/material";
import { EDUCATION_KEYS, EXPERIENCE_KEYS } from "../constants/trajectory";

export function Trajectory() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <section
      id="trajectory"
      style={{
        width: "calc(100% - 45px)",
        margin: "auto 20px auto 25px",
        border: `1px solid ${theme.palette.divider}`,
        padding: "20px",
        maxWidth: "1000px",
        boxSizing: "border-box",
        borderRadius: "8px",
        backgroundColor: theme.palette.background.b1,
      }}
    >
      <Subtitle
        subtitle={t("trajectory.title")}
        description={t("trajectory.description")}
      />

      <Box
        sx={{
          mt: 3,
          gap: 4,
          display: "grid",
        }}
      >
        <Box component="section">
          <Typography component="h3" variant="h5" gutterBottom>
            {t("trajectory.summary.title")}
          </Typography>
          <Typography sx={{ maxWidth: "75ch", lineHeight: 1.7 }}>
            {t("trajectory.summary.content")}
          </Typography>
        </Box>

        <Box component="section">
          <Typography component="h3" variant="h5" gutterBottom>
            {t("trajectory.courses.title")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              columnGap: 4,
              rowGap: 2,
            }}
          >
            {EDUCATION_KEYS.map((key) => (
              <Box
                key={key}
                sx={{
                  pt: 1.5,
                  borderTop: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography component="h4" variant="h6">
                  {t(`trajectory.courses.${key}.title`)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t(`trajectory.courses.${key}.period`)}
                </Typography>
                <Typography sx={{ mt: 1, lineHeight: 1.65 }}>
                  {t(`trajectory.courses.${key}.content`)}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section">
          <Typography component="h3" variant="h5" gutterBottom>
            {t("trajectory.experience.title")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gap: 3,
              ml: "8px",
              pl: "24px",
              borderLeft: `2px solid ${theme.palette.divider}`,
            }}
          >
            {EXPERIENCE_KEYS.map((key, index) => {
              const items = Array.from({ length: 5 }, (_, itemIndex) =>
                t(`trajectory.experience.${key}.items.${itemIndex}`, {
                  defaultValue: "",
                }),
              ).filter(Boolean);
              const visibleItems = index < 2 ? items.slice(0, 3) : [];
              const hiddenItems = index < 2 ? items.slice(3) : items;

              return (
                <Box
                  key={key}
                  sx={{
                    position: "relative",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: "-31px",
                      top: "7px",
                      width: "10px",
                      height: "10px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      border: `2px solid ${theme.palette.background.b1}`,
                      backgroundColor:
                        index === 0
                          ? theme.palette.primary.main
                          : theme.palette.text.disabled,
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      columnGap: 2,
                    }}
                  >
                    <Typography component="h4" variant="h6">
                      {t(`trajectory.experience.${key}.role`)}
                    </Typography>
                    <Typography
                      variant="body2"
                      color={
                        index === 0
                          ? theme.palette.primary.main
                          : "text.secondary"
                      }
                      sx={{ mb: 1 }}
                    >
                      {t(`trajectory.experience.${key}.period`)}
                    </Typography>
                  </Box>

                  {visibleItems.length > 0 && (
                    <Box
                      component="ul"
                      sx={{
                        m: 0,
                        pl: 2.5,
                        lineHeight: 1.65,
                        "& li + li": { mt: 0.75 },
                      }}
                    >
                      {visibleItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </Box>
                  )}

                  {hiddenItems.length > 0 && (
                    <details style={{ marginTop: "8px" }}>
                      <summary
                        style={{
                          color: theme.palette.primary.main,
                          cursor: "pointer",
                        }}
                      >
                        {t("trajectory.experience.more")}
                      </summary>
                      <Box
                        component="ul"
                        sx={{
                          m: 0,
                          mt: 1,
                          pl: 2.5,
                          lineHeight: 1.65,
                          "& li + li": { mt: 0.75 },
                        }}
                      >
                        {hiddenItems.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </Box>
                    </details>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </section>
  );
}
