import { motion } from "motion/react";
import profileImage from "../../assets/profile.jpg";

export function Profile() {
  return (
    <section
      style={{
        display: "flex",
        minWidth: "clamp(64px, calc(30vh - 92px), 150px)",
        maxWidth: "clamp(64px, calc(30vh - 92px), 150px)",
        position: "relative",
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.img
        src={profileImage}
        alt="Pablo Francisco Moura"
        whileHover={{
          scale: 1.25,
          y: -8,
          zIndex: 1002,
          boxShadow: "0 0 0 3px #646cff",
        }}
        transition={{ duration: 0.2 }}
        style={{
          width: "clamp(64px, calc(30vh - 92px), 150px)",
          height: "clamp(64px, calc(30vh - 92px), 150px)",
          margin: "0 auto",
          zIndex: 1,
          display: "block",
          position: "relative",
          objectFit: "cover",
          borderRadius: "50%",
          boxShadow: "none",
        }}
      />
    </section>
  );
}
