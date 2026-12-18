import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return <button type="button" className="theme-toggle" aria-label={dark ? "Yorug‘ rejimga o‘tish" : "Qorong‘i rejimga o‘tish"} onClick={() => setTheme(dark ? "light" : "dark")}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>;
};
export default ThemeToggle;
