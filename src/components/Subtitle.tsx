interface Props {
  subtitle: string;
  description: string;
}

export function Subtitle({ subtitle, description }: Props) {
  return (
    <div
      style={{
        gap: "12px",
        display: "flex",
        alignItems: "baseline",
      }}
    >
      <h2 style={{ fontSize: "1.17em", margin: "1em 0" }}>{subtitle}</h2>
      <p
        style={{
          opacity: 0.5,
        }}
      >
        {description}
      </p>
    </div>
  );
}
