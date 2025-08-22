import React from "react";
import styles from "./CVTable.module.scss";
import { CVData } from "../types/cv";

interface GenericCVTableProps {
  cvData: CVData[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  selectedRows: Set<number>;
  setSelectedRows: React.Dispatch<React.SetStateAction<Set<number>>>;
  // Pagination
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number;
  setPageSize: (size: number) => void;
  totalPages: number;
  // Search
  searchString: string;
  setSearchString: (search: string) => void;
  handleSearch: () => void;
  title?: string;
  showStatusColumn?: boolean;
}

export default function GenericCVTable({
  cvData,
  loading,
  error,
  refetch,
  selectedRows,
  setSelectedRows,
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  totalPages,
  searchString,
  setSearchString,
  handleSearch,
  title = "CV Data",
  showStatusColumn = false
}: GenericCVTableProps) {
  // Handle row selection
  const handleRowSelection = (index: number) => {
    const newSelectedRows = new Set(selectedRows);
    if (newSelectedRows.has(index)) {
      newSelectedRows.delete(index);
    } else {
      newSelectedRows.add(index);
    }
    setSelectedRows(newSelectedRows);
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.size === cvData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(cvData.map((_, index) => index)));
    }
  };

  // Helper function to get full name
  const getFullName = (cv: CVData) => {
    const { "First Name": firstName, "Middle Name": middleName, "Last Name": lastName } = cv["Personal Information"];
    const names = [firstName, middleName, lastName].filter(Boolean);
    return names.length > 0 ? names.join(' ') : 'N/A';
  };

  // Helper function to get primary site name
  const getPrimarySiteName = (cv: CVData) => {
    const affiliations = cv["Flourish Site Affiliations"];
    return affiliations && affiliations.length > 0 ? affiliations[0]["Site Name"] : 'N/A';
  };

  // Page size options
  const pageSizeOptions = [5, 10, 20, 50, 100];

  if (loading) {
    return (
      <div className={styles.tableWrapper}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          Loading {title}...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.tableWrapper}>
        <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>
          Error: {error}
          <br />
          <button onClick={refetch} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (cvData.length === 0) {
    return (
      <div className={styles.tableWrapper}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          No {title} available.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      {/* Page Size Selector */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '1rem',
        padding: '0.5rem 0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label htmlFor="pageSize">Rows per page:</label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            {pageSizeOptions.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
        
        <div style={{ fontSize: '0.875rem', color: '#666' }}>
          Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, cvData.length)} of {cvData.length} entries
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th style={{ width: '50px' }}>
              <input 
                type="checkbox" 
                checked={selectedRows.size === cvData.length && cvData.length > 0}
                onChange={handleSelectAll}
              />
            </th>
            <th style={{ width: '20%' }}>Full Name</th>
            <th style={{ width: '25%' }}>Site Name</th>
            <th style={{ width: '20%' }}>Role</th>
            <th style={{ width: '15%' }}>Created At</th>
            {!showStatusColumn && (
              <th style={{ width: '20%' }}>Created By</th>
            )}
          </tr>
        </thead>
        <tbody>
          {cvData.map((cv, idx) => (
            <tr key={idx}>
              <td>
                <input 
                  type="checkbox" 
                  checked={selectedRows.has(idx)}
                  onChange={() => handleRowSelection(idx)}
                />
              </td>
              <td>{getFullName(cv)}</td>
              <td>{getPrimarySiteName(cv)}</td>
              <td>{cv["Role"] || 'N/A'}</td>
              <td>{cv["Date Added"] || 'N/A'}</td>
              {!showStatusColumn && (
                <td>{cv["Updated By"] || 'N/A'}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
