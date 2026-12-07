import { Project } from "./Project";
import { PROJECTS } from "../../constants/app";
import { useTheme } from "@mui/material";
import { Subtitle } from "../Subtitle";
import { useTranslation } from "react-i18next";

export function Projects() {
  const theme = useTheme();

  const { t } = useTranslation();

  return (
    <section
      id="projects"
      style={{
        border: `1px solid ${theme.palette.divider}`,
        margin: "auto 20px auto 25px",
        padding: "12px",
        maxWidth: "1000px",
        position: "relative",
        borderRadius: "8px",
        backgroundColor: theme.palette.background.b1,
      }}
    >
      <Subtitle
        subtitle={t("projects.title")}
        description={t("projects.description")}
      />
      <div
        style={{
          width: "100%",
          padding: "20px",
          maxWidth: "100%",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            gap: "20px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            maxWidth: "100%",
            overflow: "hidden",
          }}
        >
          {PROJECTS.map((project, idx) => (
            <div
              key={project.title + idx}
              style={{
                minWidth: 0,
                gridColumn: project.video ? "1 / -1" : "auto",
              }}
            >
              <Project project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
