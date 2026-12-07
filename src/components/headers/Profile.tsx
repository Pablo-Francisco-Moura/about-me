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
      <img
        src={profileImage}
        alt="Pablo Francisco Moura"
        style={{
          width: "clamp(64px, calc(30vh - 92px), 150px)",
          height: "clamp(64px, calc(30vh - 92px), 150px)",
          margin: "0 auto",
          zIndex: 1,
          display: "block",
          position: "relative",
          objectFit: "cover",
          borderRadius: "50%",
        }}
      />
    </section>
  );
}
