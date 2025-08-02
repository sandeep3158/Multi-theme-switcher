import { Link } from "react-router-dom";
import { ThemeDropdown } from "./ThemeDropdown";
interface IHeader {
  hideNav?: boolean;
}

export const Header = ({ hideNav = false }: IHeader) => {
  return (
    <header
      style={{ width: hideNav ? "calc(100% - 192px)" : "100%" }}
      className={` flex justify-between p-4 fixed top-0 ${
        hideNav ? "bg-gray-800" : "bg-white"
      } shadow z-10`}
    >
      <h1 className="font-bold text-xl">MultiThemeApp</h1>
      <div className="flex gap-4 items-center">
        {!hideNav && (
          <>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </>
        )}
        <ThemeDropdown />
      </div>
    </header>
  );
};
