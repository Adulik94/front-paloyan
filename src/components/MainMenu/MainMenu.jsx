import "./MainMenu.css";
import { ReactComponent as ArrowIcon } from "../../assets/icons/arrow-down.svg";
import { Submenu } from "../data/menuItems";

const MainMenu = ({ items }) => {
  return (
    <nav className="header__menu">
      <ul className="main-menu">
        {items.map((item) => (
          <li
            key={item.label}
            className={`main-menu__item${
              item.submenu ? " has-submenu" : ""
            }`}
          >
            <a
              href="/"
              className="main-menu__item-link"
            >
              {item.label}
              {item.submenu && (
                <ArrowIcon className="menu-arrow" />
              )}
            </a>
            {item.submenu && (
              <Submenu
                submenuItems={item.submenu}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

MainMenu.displayName = "Main Menu";
export default MainMenu;
