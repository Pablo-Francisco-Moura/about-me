"use client";

import { Style } from "./Style";
import { Skills } from "../skills";
import { Thanks } from "../Thanks";
import { Header } from "../headers";
import { Projects } from "../projects";
import { Contacts } from "../Contacts";
import { Copyright } from "../Copyright";
import { Trajectory } from "../Trajectory";
import { Description } from "../Description";
import { Tooltip, useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  Mail,
} from "lucide-react";

export default function MainLayout() {
  const mainLayoutRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery("(max-width: 500px)");
  const theme = useTheme();
  const { t } = useTranslation();

  const [hidden, setHidden] = useState(false);
  const [compactNavigation, setCompactNavigation] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.slice(1);
    return ["skills", "projects", "trajectory", "contacts"].includes(hash)
      ? hash
      : "skills";
  });
  const navigationItems = [
    { target: "skills", label: t("skills.title"), Icon: Code2 },
    { target: "projects", label: t("projects.title"), Icon: FolderKanban },
    {
      target: "trajectory",
      label: t("trajectory.title"),
      Icon: BriefcaseBusiness,
    },
    {
      target: "contacts",
      label: t("navigation.contacts"),
      Icon: Mail,
    },
  ];

  useEffect(() => {
    const element = mainLayoutRef.current;
    if (!element) return;

    let previous = 0;

    const onScroll = () => {
      const current = element.scrollTop;
      setCompactNavigation(current > 24);

      if (current > previous && current > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      const atBottom =
        element.scrollTop + element.clientHeight >= element.scrollHeight - 2;

      let nextSection = "skills";
      if (atBottom) {
        nextSection = "contacts";
      } else {
        for (const target of ["skills", "projects", "trajectory", "contacts"]) {
          const section = document.getElementById(target);
          if (section && section.getBoundingClientRect().top <= 180) {
            nextSection = target;
          }
        }
      }

      setActiveSection(nextSection);
      const nextHash = `#${nextSection}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, "", nextHash);
      }
      previous = current;
    };

    element.addEventListener("scroll", onScroll, { passive: true });
    return () => element.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleTerminalNavigation = (event: Event) => {
      const target = (event as CustomEvent<string>).detail;
      if (target !== "trajectory" && target !== "projects") return;

      setActiveSection(target);
      const container = mainLayoutRef.current;
      const targetElement = document.getElementById(target);
      if (!container || !targetElement) return;

      const scrollToTarget = () => {
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetElement.getBoundingClientRect();
        const top = Math.max(
          0,
          container.scrollTop + targetRect.top - containerRect.top - 24,
        );

        container.scrollTo({ top, behavior: "smooth" });
      };

      requestAnimationFrame(scrollToTarget);
      window.setTimeout(scrollToTarget, 400);
    };

    window.addEventListener("terminal:navigate", handleTerminalNavigation);
    return () =>
      window.removeEventListener("terminal:navigate", handleTerminalNavigation);
  }, []);

  return (
    <div id="main-layout" ref={mainLayoutRef}>
      <Header hidden={hidden} />

      <main
        className="content"
        style={{
          gap: "20px",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <section className="hero" />

        <nav
          className="section-navigation"
          aria-label={t("navigation.sections")}
          style={{
            top: compactNavigation
              ? "50%"
              : hidden
                ? 8
                : "calc(var(--header-height) + 8px)",
            left: compactNavigation ? (isMobile ? "0px" : "16px") : undefined,
            zIndex: 90,
            width: compactNavigation
              ? isMobile
                ? "36px"
                : "48px"
              : "fit-content",
            minWidth: compactNavigation ? 0 : undefined,
            maxWidth: compactNavigation ? "none" : "calc(100% - 32px)",
            maxHeight: compactNavigation ? "min(70vh, 360px)" : undefined,
            margin: compactNavigation ? 0 : "auto 16px",
            padding: compactNavigation
              ? isMobile
                ? "4px 2px"
                : "6px 4px"
              : "6px",
            display: "flex",
            position: compactNavigation ? "fixed" : "sticky",
            boxSizing: "border-box",
            flexWrap: "nowrap",
            flexDirection: compactNavigation ? "column" : "row",
            justifyContent: "center",
            alignItems: "center",
            gap: compactNavigation ? "4px" : "4px",
            transform: compactNavigation ? "translateY(-50%)" : "none",
            overflowY: compactNavigation ? "auto" : "visible",
            overflowX: "hidden",
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(24, 24, 24, 0.92)"
                : "rgba(249, 249, 249, 0.94)",
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
            backdropFilter: "blur(12px)",
            transition:
              "left 180ms ease, top 180ms ease, transform 180ms ease, background-color 180ms ease, width 180ms ease",
          }}
        >
          {navigationItems.map(({ target, label, Icon }) => (
            <Tooltip
              key={target}
              title={compactNavigation ? label : ""}
              placement="right"
              arrow
            >
              <a
                href={`#${target}`}
                aria-label={label}
                aria-current={target === activeSection ? "location" : undefined}
                onClick={() => setActiveSection(target)}
                style={{
                  width: compactNavigation
                    ? isMobile
                      ? "32px"
                      : "40px"
                    : "78px",
                  height: compactNavigation
                    ? isMobile
                      ? "32px"
                      : "40px"
                    : "56px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: compactNavigation ? "row" : "column",
                  gap: compactNavigation ? 0 : "4px",
                  color:
                    target === activeSection
                      ? theme.palette.primary.contrastText
                      : theme.palette.text.primary,
                  fontSize: compactNavigation ? "13px" : "12px",
                  lineHeight: 1.1,
                  padding: compactNavigation ? 0 : "6px 8px",
                  whiteSpace: "nowrap",
                  borderRadius: "6px",
                  backgroundColor:
                    target === activeSection
                      ? theme.palette.primary.main
                      : "transparent",
                  transition:
                    "background-color 180ms ease, color 180ms ease, transform 180ms ease",
                  opacity: 1,
                  textDecoration: "none",
                }}
              >
                <Icon size={compactNavigation ? 18 : 16} aria-hidden="true" />
                {!compactNavigation && <span>{label}</span>}
              </a>
            </Tooltip>
          ))}
        </nav>

        <Description />

        <Skills />

        <Projects />

        <Trajectory />

        <Thanks />

        <Contacts isMobile={isMobile} />

        <Copyright isMobile={isMobile} />
      </main>

      <Style />
    </div>
  );
}
