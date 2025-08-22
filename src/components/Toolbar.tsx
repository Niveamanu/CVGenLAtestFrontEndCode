import React from "react";
import styles from "./Toolbar.module.scss";
import searchIcon from "./search.svg";

export default function Toolbar({ onCreate, onDownload, searchValue, onSearch, onSearchSubmit }) {
  return (
    <div className={styles.toolbar}>
      <div className="col-7">
        <h1 style={{ fontSize: "20px" }}>Professional CV Generator</h1>
      </div>
      <div className={styles.searchWrapper}>
        <img src={searchIcon} alt="Search" className={styles.searchIcon} />
        <input
          type="text"
          className={styles.search}
          placeholder="Search..."
          value={searchValue}
          onChange={e => onSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && onSearchSubmit()}
        />
        <button 
          className={styles.searchBtn}
          onClick={onSearchSubmit}
        >
          Search
        </button>
      </div>
      <button className={styles.createBtn} onClick={onCreate}>Create New CV</button>
    </div>
  );
}
