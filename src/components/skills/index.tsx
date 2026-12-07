import { SKILLS } from "../../constants/app";
import { useTheme } from "@mui/material";
import { Subtitle } from "../Subtitle";
import { useTranslation } from "react-i18next";

export function Skills() {
  const theme = useTheme();
  const { t } = useTranslation();
  const skills = SKILLS.map((skill) => (
    <li className="skills-marquee__item" key={skill.name}>
      <img src={skill.image} alt="" />
      <span>{skill.name}</span>
    </li>
  ));

  return (
    <section
      id="skills"
      style={{
        width: "calc(100% - 45px)",
        margin: "auto 20px auto 25px",
        border: `1px solid ${theme.palette.divider}`,
        padding: "12px",
        maxWidth: "1000px",
        boxSizing: "border-box",
        borderRadius: "10px",
        backgroundColor: theme.palette.background.b1,
      }}
    >
      <Subtitle
        subtitle={t("skills.title")}
        description={t("skills.description")}
      />
      <div className="skills-marquee">
        <div className="skills-marquee__track">
          <ul className="skills-marquee__list" aria-label={t("skills.title")}>
            {skills}
          </ul>
          <ul className="skills-marquee__list" aria-hidden="true">
            {skills}
          </ul>
        </div>
      </div>
      <style>{`
        @keyframes skills-marquee {
          to { transform: translateX(-50%); }
        }

        .skills-marquee {
          width: 100%;
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        }

        .skills-marquee__track {
          display: flex;
          width: max-content;
          animation: skills-marquee 36s linear infinite;
        }

        .skills-marquee__list {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          margin: 0;
          padding: 8px 0;
          list-style: none;
        }

        .skills-marquee__item {
          display: flex;
          flex: 0 0 auto;
          width: 96px;
          height: 76px;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 6px;
          padding: 6px;
          box-sizing: border-box;
          border-right: 1px solid rgba(127, 127, 127, 0.35);
          text-align: center;
          font-size: 13px;
          line-height: 1.2;
        }

        .skills-marquee__item img {
          width: 26px;
          height: 26px;
          object-fit: contain;
        }

        .skills-marquee:hover .skills-marquee__track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-marquee__track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
