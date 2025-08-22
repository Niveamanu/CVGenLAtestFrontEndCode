import React from "react";
import { useCV } from "../hooks";
import GenericCVTable from "./GenericCVTable";

export default function CVTable() {
  const { 
    cvData, 
    loading, 
    error, 
    refetch, 
    selectedRows, 
    setSelectedRows,
    // Pagination
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    // Search
    searchString,
    setSearchString,
    handleSearch,
  } = useCV();

  return (
    <GenericCVTable
      cvData={cvData}
      loading={loading}
      error={error}
      refetch={refetch}
      selectedRows={selectedRows}
      setSelectedRows={setSelectedRows}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      totalPages={totalPages}
      searchString={searchString}
      setSearchString={setSearchString}
      handleSearch={handleSearch}
      title="CV Collection"
    />
  );
}
