import React from "react";
import styles from "./Pagination.module.scss";

export default function Pagination({ page = 1, totalPages = 5, onPageChange }) {
  return (
    <div className={styles.pagination}>
      <button onClick={() => onPageChange(1)} disabled={page === 1}>&laquo;</button>
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>&lt;</button>
      {[...Array(totalPages)].map((_, idx) => (
        <button
          key={idx + 1}
          className={page === idx + 1 ? styles.active : ""}
          onClick={() => onPageChange(idx + 1)}
        >
          {idx + 1}
        </button>
      ))}
      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>&gt;</button>
      <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>&raquo;</button>
    </div>
  );
}
