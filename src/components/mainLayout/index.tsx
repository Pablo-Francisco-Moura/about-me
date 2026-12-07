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
import { useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function MainLayout() {
  const mainLayoutRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery("(max-width: 500px)");
  const theme = useTheme();
  const { t } = useTranslation();

  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.slice(1);
    return ["skills", "projects", "trajectory", "contacts"].includes(hash)
      ? hash
      : "skills";
  });

  useEffect(() => {
    const element = mainLayoutRef.current;
    if (!element) return;

    let previous = 0;

    const onScroll = () => {
      const current = element.scrollTop;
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
            top: hidden ? 8 : "calc(var(--header-height) + 8px)",
            zIndex: 90,
            width: "fit-content",
            minWidth: "min(720px, calc(100% - 32px))",
            maxWidth: "calc(100% - 32px)",
            margin: "auto 16px",
            padding: "6px",
            display: "flex",
            position: "sticky",
            boxSizing: "border-box",
            flexWrap: "nowrap",
            justifyContent: "center",
            gap: "4px",
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(24, 24, 24, 0.92)"
                : "rgba(249, 249, 249, 0.94)",
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
            backdropFilter: "blur(12px)",
          }}
        >
          {[
            ["skills", t("skills.title")],
            ["projects", t("projects.title")],
            ["trajectory", t("trajectory.title")],
            ["contacts", t("navigation.contacts")],
          ].map(([target, label]) => (
            <a
              key={target}
              href={`#${target}`}
              aria-current={target === activeSection ? "location" : undefined}
              onClick={() => setActiveSection(target)}
              style={{
                color:
                  target === activeSection
                    ? theme.palette.primary.contrastText
                    : theme.palette.text.primary,
                fontSize: "13px",
                lineHeight: 1,
                padding: "9px 10px",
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
              {label}
            </a>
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
