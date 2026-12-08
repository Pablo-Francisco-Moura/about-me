import { Terminal } from "../../terminal";
import { ThemeSwitch } from "./ThemeSwitch";
import { LanguageSwitch } from "./LanguageSwitch";

export function Controls() {
  return (
    <div
      style={{
        top: "0px",
        gap: "8px",
        right: "24px",
        zIndex: 1001,
        display: "flex",
        position: "absolute",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Terminal hide={false} />

      <ThemeSwitch />

      <LanguageSwitch />
    </div>
  );
}
