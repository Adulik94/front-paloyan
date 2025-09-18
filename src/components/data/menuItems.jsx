import { ReactComponent as ArrowIcon } from "../../assets/icons/arrow-down.svg";

export const menuItems = [
  {
    label: "Demos",
    submenu: ["Demos 1", "Demos 2", "Demos 3"],
  },
  {
    label: "Post",
    submenu: [
      "Post Header",
      "Post Layout",
      "Share Buttons",
      "Gallery Post",
      "Video Post",
    ],
  },
  {
    label: "Features",
    submenu: ["Shortcodes", "Typography"],
  },
  {
    label: "Categories",
    submenu: ["Category 1", "Category 2"],
  },
  {
    label: "Shop",
    submenu: ["Shop Layout", "Product Page"],
  },
  {
    label: "Buy Now",
    submenu: ["buy now", "order"],
  },
];

export const Submenu = ({ submenuItems }) => (
  <ul className="submenu">
    {submenuItems.map((sub, index) => (
      <li key={index} className="submenu__item">
        <a href="/" className="submenu__link">
          {sub}
          <ArrowIcon className="sub-arrow" />
        </a>
      </li>
    ))}
  </ul>
);
