import { useThemeContext } from "../context/ThemeProvider";

export const ChildComp = () => {
  const { theme, setTheme } = useThemeContext();

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = e.target.value;
    if (theme !== newTheme) setTheme(newTheme);
  };

  return (
    <div>
      <p>Your chosen theme is: {theme}</p>
      <label htmlFor="theme">Change the theme to: </label>
      <select
        id="theme"
        value={theme}
        name="changeTheme"
        onChange={handleThemeChange}
      >
        <option value="light">light</option>
        <option value="dark">dark</option>
      </select>
    </div>
  );
};
