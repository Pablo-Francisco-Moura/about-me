import { LinearProgress, Tooltip } from "@mui/material";
import { VolumeX } from "lucide-react";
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
  const [videoProgress, setVideoProgress] = useState(0);

  const updateVideoProgress = (video: HTMLVideoElement) => {
    setVideoProgress(
      Number.isFinite(video.duration) && video.duration > 0
        ? (video.currentTime / video.duration) * 100
        : 0,
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.link);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }

    window.setTimeout(() => setCopyStatus(null), 2000);
  };

  const projectDetails = (
    <CardContent
      sx={{ width: "100%", boxSizing: "border-box", pb: 1.5 }}
    >
      <Typography
        gutterBottom
        variant="h5"
        component="h3"
        sx={project.video ? undefined : { minHeight: "2.67em" }}
      >
        {t(project.title)}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={project.video ? undefined : { minHeight: "4.3em" }}
      >
        {t(project.description)}
      </Typography>
    </CardContent>
  );

  return (
    <Card
      sx={{
        backgroundColor: "background.b2",
      }}
    >
      {project.video ? (
        <div
          style={{
            display: "flex",
            padding: "40px 40px 0",
            boxSizing: "border-box",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <div style={{ width: "min(100%, 800px)" }}>
            <div style={{ position: "relative" }}>
              <video
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={t(project.title)}
                onLoadedMetadata={(event) =>
                  updateVideoProgress(event.currentTarget)
                }
                onTimeUpdate={(event) =>
                  updateVideoProgress(event.currentTarget)
                }
                style={{
                  width: "100%",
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
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("project.open")} ${t(project.title)}`}
                style={{
                  inset: "0 0 48px",
                  zIndex: 2,
                  position: "absolute",
                  cursor: "pointer",
                }}
              />
              <Tooltip title={t("project.audio_unavailable")} arrow>
                <span
                  aria-label={t("project.audio_unavailable")}
                  role="img"
                  tabIndex={0}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                  style={{
                    top: "12px",
                    right: "12px",
                    width: "32px",
                    height: "32px",
                    zIndex: 3,
                    display: "flex",
                    position: "absolute",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    background: "rgba(0, 0, 0, 0.72)",
                    borderRadius: "50%",
                    cursor: "help",
                  }}
                >
                  <VolumeX size={18} aria-hidden="true" />
                </span>
              </Tooltip>
            </div>
            <LinearProgress
              aria-label={t("project.video_progress")}
              variant="determinate"
              value={videoProgress}
              sx={{
                width: "96%",
                mx: "auto",
                height: 4,
                backgroundColor: "rgba(255, 255, 255, 0.28)",
                "& .MuiLinearProgress-bar": {
                  backgroundColor: "#4b5fff",
                  transition: "none",
                },
              }}
            />
          </div>
          {projectDetails}
        </div>
      ) : (
        <CardActionArea
          component="a"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            padding: "16px 16px 0",
            boxSizing: "border-box",
            alignItems: "stretch",
            flexDirection: "column",
          }}
        >
          <CardMedia
            alt={t(project.title)}
            image={project.image}
            component="img"
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              height: "auto",
              objectFit: "cover",
              borderRadius: "4px",
            }}
          />
          {projectDetails}
        </CardActionArea>
      )}
      <CardActions
        sx={{ width: "100%", boxSizing: "border-box", px: 2, pt: 0, pb: 1 }}
      >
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
