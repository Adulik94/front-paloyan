import "./MobileMenu.css";
import { useState, useEffect } from "react";
import { ReactComponent as ArrowIcon } from "../../assets/icons/arrow-down.svg";
import { ReactComponent as CloseIcon } from "../../assets/icons/close.svg";
import { ReactComponent as HamburgerIcon } from "../../assets/icons/hamburger.svg";
import { menuItems } from "../data/menuItems";

export const MobileSubmenu = ({
  submenuItems,
  closeMenu,
  isOpen,
  id,
}) => (
  <ul
    id={id}
    className={`mobile-submenu ${
      isOpen ? "mobile-submenu--open" : ""
    }`}
  >
    {submenuItems.map((sub, subIndex) => (
      <li
        key={subIndex}
        className="mobile-submenu__item"
      >
        <a
          href="/"
          className="mobile-submenu__link"
          onClick={closeMenu}
        >
          {sub}
        </a>
      </li>
    ))}
  </ul>
);

const MobileMenuList = ({ items, closeMenu }) => {
  const [openSubmenu, setOpenSubmenu] =
    useState(null);

  const toggleSubmenu = (index) => {
    setOpenSubmenu(
      openSubmenu === index ? null : index
    );
  };

  return (
    <ul className="mobile-menu__list">
      {items.map((item, index) => (
        <li
          key={item.label}
          className="mobile-menu__item"
        >
          <div className="mobile-menu__link-wrapper">
            <a
              href="/"
              className="mobile-menu__link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
            {item.submenu?.length > 0 && (
              <button
                className={`mobile-menu__submenu-toggle ${
                  openSubmenu === index
                    ? "mobile-menu__submenu-toggle--open"
                    : ""
                }`}
                onClick={() =>
                  toggleSubmenu(index)
                }
                aria-label={`Toggle ${item.label} submenu`}
                aria-expanded={
                  openSubmenu === index
                }
                aria-controls={`submenu-${index}`}
              >
                <ArrowIcon />
              </button>
            )}
          </div>

          {item.submenu?.length > 0 && (
            <MobileSubmenu
              submenuItems={item.submenu}
              closeMenu={closeMenu}
              isOpen={openSubmenu === index}
              id={`submenu-${index}`}
            />
          )}
        </li>
      ))}
    </ul>
  );
};

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  // blocking the body scrolling
  useEffect(() => {
    document.body.style.overflow = isOpen
      ? "hidden"
      : "unset";
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <button
        className="mobile-menu-toggle"
        onClick={toggleMenu}
        aria-label="Open mobile menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu-nav"
      >
        <HamburgerIcon />
      </button>

      {isOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={closeMenu}
        />
      )}

      <nav
        className={`mobile-menu ${
          isOpen ? "mobile-menu--open" : ""
        }`}
        id="mobile-menu-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Menu"
      >
        <div className="mobile-menu__header">
          {/* Logo in the mobile menu */}
          <a href="/" onClick={closeMenu}>
            <img
              src="/logo.svg"
              alt="Your Site Name"
              className="mobile-menu__logo"
            />
          </a>
          <button
            className="mobile-menu__close"
            onClick={closeMenu}
            aria-label="Close mobile menu"
          >
            <CloseIcon />
          </button>
        </div>

        <MobileMenuList
          items={menuItems}
          closeMenu={closeMenu}
        />
      </nav>
    </>
  );
};

MobileMenu.displayName = "Mobile Menu";

export default MobileMenu;
