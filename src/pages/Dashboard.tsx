import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import Toolbar from "../components/Toolbar";
import CVTable from "../components/CVTable";
import DraftCVsTable from "../components/DraftCVsTable";
import ArchivedCVsTable from "../components/ArchivedCVsTable";
import Pagination from "../components/Pagination";
import styles from "./Dashboard.module.scss";
import { useNavigate } from "react-router-dom";
import { pageTransitions, staggerContainer, staggerItem } from "../utils/animations";
import { useCV, useDraftCVs, useArchivedCVs } from "../hooks";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("collection");
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  
  // Get CV data and pagination state for different tabs
  const { currentPage, setCurrentPage, totalPages, setSearchString, handleSearch } = useCV();
  const { currentPage: draftCurrentPage, setCurrentPage: setDraftCurrentPage, totalPages: draftTotalPages, setSearchString: setDraftSearchString, handleSearch: handleDraftSearch } = useDraftCVs();
  const { currentPage: archivedCurrentPage, setCurrentPage: setArchivedCurrentPage, totalPages: archivedTotalPages, setSearchString: setArchivedSearchString, handleSearch: handleArchivedSearch } = useArchivedCVs();

  return (
    <motion.div 
      className={styles.dashboardBg}
      initial={pageTransitions.initial}
      animate={pageTransitions.animate}
      exit={pageTransitions.exit}
      transition={pageTransitions.transition}
    >
      <Header />
      <motion.div 
        className={styles.dashboardContainer}
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
          <motion.div variants={staggerItem}>
            <Toolbar
              onCreate={() => {
                navigate("/create-cv");
              }}
              onDownload={() => alert("Download")}
              searchValue={search}
              onSearch={(value: string) => {
                setSearch(value);
                setSearchString(value);
                setDraftSearchString(value);
                setArchivedSearchString(value);
              }}
              onSearchSubmit={() => {
                if (activeTab === "collection") {
                  handleSearch();
                } else if (activeTab === "activities") {
                  handleDraftSearch();
                } else if (activeTab === "archived") {
                  handleArchivedSearch();
                }
              }}
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          </motion.div>
          <motion.div variants={staggerItem}>
            {activeTab === "collection" && <CVTable />}
            {activeTab === "activities" && <DraftCVsTable />}
            {activeTab === "archived" && <ArchivedCVsTable />}
          </motion.div>
          <motion.div variants={staggerItem}
            className={styles.cardStyleLayout}
          style={{
            position: "absolute",
            bottom: "0px",
            width: "97.5%",
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.8)",
          }}>
            <Pagination 
              page={
                activeTab === "collection" ? currentPage :
                activeTab === "activities" ? draftCurrentPage :
                archivedCurrentPage
              }
              totalPages={
                activeTab === "collection" ? totalPages :
                activeTab === "activities" ? draftTotalPages :
                archivedTotalPages
              }
              onPageChange={
                activeTab === "collection" ? setCurrentPage :
                activeTab === "activities" ? setDraftCurrentPage :
                setArchivedCurrentPage
              }
            />
          </motion.div>
      </motion.div>
    </motion.div>
  );
}
