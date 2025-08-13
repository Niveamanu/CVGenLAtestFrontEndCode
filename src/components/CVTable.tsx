import React from "react";
import styles from "./CVTable.module.scss";

const mockData = [
  {
    fullName: "Dr. Emily Carter",
    siteName: "Flourish Research Acquisitions",
    certification: "Basic Life Support, American...",
    training: "Global Health Network",
    scale: "lorem",
    indication: "lorem",
    date: "10 July 2025",
    checked: true,
  },
  {
    fullName: "Dr. Sophia Rodriguez",
    siteName: "Flourish Research Acquisitions",
    certification: "Cardio Vascular Disease, Am...",
    training: "American college of cardiology",
    scale: "lorem",
    indication: "lorem",
    date: "10 July 2025",
    checked: true,
  },
];

export default function CVTable() {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th><input type="checkbox" checked readOnly /></th>
            <th>Full Name</th>
            <th>Site Name</th>
            <th>Certification Title</th>
            <th>Training Program</th>
            <th>Scale / Rating Name</th>
            <th>Indication</th>
            <th>Date Added</th>
          </tr>
        </thead>
        <tbody>
          {mockData.map((row, idx) => (
            <tr key={idx}>
              <td><input type="checkbox" checked={row.checked} readOnly /></td>
              <td>{row.fullName}</td>
              <td>{row.siteName}</td>
              <td>{row.certification}</td>
              <td>{row.training}</td>
              <td>{row.scale}</td>
              <td>{row.indication}</td>
              <td>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
