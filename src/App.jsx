import { ThemeProvider } from "./context/ThemeProvider";
import { ContentArea } from "./components/ContentArea";
import { ThemeToggle } from "./components/ThemeToggle";

export default function App() {
  return (
    <ThemeProvider>
      <ContentArea />
      <ThemeToggle />
    </ThemeProvider>
  );
}
