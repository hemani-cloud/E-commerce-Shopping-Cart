import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const ContentArea = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme === "light" ? "bg-light" : "bg-dark"}>
      <h1>Current Theme: {theme}</h1>
      <p>This area changes background based on the theme.</p>
    </div>
  );
};
