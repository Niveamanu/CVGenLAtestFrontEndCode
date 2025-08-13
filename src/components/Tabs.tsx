import React from "react";
import styles from "./Tabs.module.scss";
import DownloadButton from "./DownloadButton";
import { toast } from "react-toastify";
export default function Tabs({ activeTab, onTabChange }) {
  const tabs = [
    { label: "CV Collection", value: "collection" },
    { label: "Recent Activities", value: "activities" },
    { label: "Archived CVs", value: "archived" },
  ];
  return (
    <div className={styles.tabsBarWrapper}>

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
    <DownloadButton onClick={() => { toast.success("Download started!", {
      autoClose: 2000
    }); }} />
  </div>
  );
}
