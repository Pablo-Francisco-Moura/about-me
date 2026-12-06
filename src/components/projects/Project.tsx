import { Tooltip } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { TypeProject } from "../../types/app";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import CardActionArea from "@mui/material/CardActionArea";

interface Props {
  project: TypeProject;
}

export function Project({ project }: Props) {
  const { t } = useTranslation();

  const [copyStatus, setCopyStatus] = useState<"success" | "error" | null>(
    null,
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.link);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }

    window.setTimeout(() => setCopyStatus(null), 2000);
  };

  return (
    <Card
      sx={{
        backgroundColor: "background.b2",
      }}
    >
      <CardActionArea
        component="a"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "flex",
          padding: "40px",
          flexDirection: "column",
        }}
      >
        {project.video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={t(project.title)}
            style={{
              width: "min(100%, 800px)",
              aspectRatio: "16 / 9",
              height: "auto",
              display: "block",
              objectFit: "contain",
              backgroundColor: "#111",
              borderRadius: "4px",
            }}
          >
            <source src={project.video} type="video/mp4" />
          </video>
        ) : (
          <CardMedia
            alt={t(project.title)}
            width="140"
            image={project.image}
            height="140"
            component="img"
          />
        )}
        <CardContent>
          <Typography gutterBottom variant="h5" component="h3">
            {t(project.title)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t(project.description)}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Tooltip title={t("project.share_info")} arrow>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Button size="small" color="primary" onClick={handleCopy}>
              {t("project.share")}
            </Button>
            {copyStatus && (
              <Typography
                variant="caption"
                color={copyStatus === "success" ? "success.main" : "error.main"}
                sx={{
                  textAlign: "center",
                  ml: "8px",
                  mt: "20px",
                  position: "absolute",
                }}
              >
                {t(
                  copyStatus === "success"
                    ? "project.link_copied"
                    : "project.copy_failed",
                )}
              </Typography>
            )}
          </div>
        </Tooltip>

        <Tooltip title={t("project.open_info")} arrow>
          <Button
            component="a"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            color="primary"
          >
            {t("project.open")}
          </Button>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
