import { useState } from "react";
import "./SearchBar.css";
import searchIcon from "../../assets/icons/search.svg";

function SearchBar({ search, setSearch }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="searchBox">
      <input
        className="searchInput"
        type="text"
        value={search}
        name=""
        placeholder="Search"
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />
      <button className="searchButton" href="/">
        <img
          src={searchIcon}
          alt="search"
          className="material-icons"
          onClick={() => setOpen(!open)}
        />
      </button>
    </div>
  );
}

SearchBar.displayName = "SearchBar";

export default SearchBar;
