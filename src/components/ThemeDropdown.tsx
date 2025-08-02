import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../app/store";
import { setTheme, type Theme } from "../features/theme/themeSlice";
import { useCallback } from "react";

export const ThemeDropdown = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.current);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      dispatch(setTheme(e.target.value as Theme));
    },
    []
  );

  return (
    <select
      value={theme}
      onChange={handleChange}
      className={`border p-1 rounded ${
        theme === "theme2" ? "bg-gray-800" : ""
      }`}
    >
      <option value="theme1">Theme 1</option>
      <option value="theme2">Theme 2</option>
      <option value="theme3">Theme 3</option>
    </select>
  );
};
