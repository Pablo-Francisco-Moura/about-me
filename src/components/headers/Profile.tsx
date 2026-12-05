import profileImage from "../../assets/profile.jpg";

export function Profile() {
  return (
    <section
      style={{
        display: "flex",
        minWidth: "150px",
        maxWidth: "150px",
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
          width: 150,
          height: 150,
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
