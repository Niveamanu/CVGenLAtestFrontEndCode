import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import Toolbar from "../components/Toolbar";
import CVTable from "../components/CVTable";
import Pagination from "../components/Pagination";
import styles from "./Dashboard.module.scss";
import { useNavigate } from "react-router-dom";
import { pageTransitions, staggerContainer, staggerItem } from "../utils/animations";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("collection");
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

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
              onSearch={setSearch}
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          </motion.div>
          <motion.div variants={staggerItem}>
            {activeTab === "collection" && <CVTable />}
            {/* Add Recent Activities and Archived CVs components as needed */}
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
            <Pagination page={page} totalPages={5} onPageChange={setPage} />
          </motion.div>
      </motion.div>
    </motion.div>
  );
}
