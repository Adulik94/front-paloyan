import "./Header.css";
import { useState, useEffect } from "react";
import MainMenu from "../MainMenu/MainMenu";
import MobileMenu from "../MobileMenu/MobileMenu";
import SearchBar from "../SearchInput/SearchBar";
import { menuItems } from "../data/menuItems";

function Header({ search, setSearch }) {
  const [isSticky, setIsSticky] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] =
    useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsSticky(currentScrollY > 0);

      if (currentScrollY > 200) {
        setIsHidden(currentScrollY > lastScrollY);
      } else {
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );
    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, [lastScrollY]);

  return (
    <header
      className={`site-header ${
        isSticky ? "site-header--sticky" : ""
      } ${isHidden ? "site-header--hidden" : ""}`}
    >
      <nav className="header__top">
        <div className="header__left">
          <MobileMenu items={menuItems} />
        </div>
        <a href="/" className="header__logo">
          <img
            src="/logo.svg"
            alt="Logo"
            className="logo"
          />
        </a>
        <div className="header__right">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />
        </div>
      </nav>
      <nav className="header__menu-section">
        <MainMenu items={menuItems} />
      </nav>
    </header>
  );
}

Header.displayName = "Header";
export default Header;
