import React from "react";
import styles from "./Tabs.module.scss";

export default function Tabs({ activeTab, onTabChange }) {
  const tabs = [
    { label: "CV Collection", value: "collection" },
    { label: "Recent Activities", value: "activities" },
    { label: "Archived CVs", value: "archived" },
  ];
  return (
    <nav className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={activeTab === tab.value ? styles.active : styles.tab}
          onClick={() => onTabChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
