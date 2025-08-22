import { useState, useEffect, useCallback } from 'react';
import { CVData } from '../types/cv';
import { useApiClient } from './useApiClient';
import { PaginationParams } from '../api/services/cv';

interface UseArchivedCVsReturn {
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
}

export const useArchivedCVs = (): UseArchivedCVsReturn => {
  const [cvData, setCvData] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Search state
  const [searchString, setSearchString] = useState<string>('');
  
  const apiClient = useApiClient();

  const fetchCVData = useCallback(async () => {
    if (!apiClient) {
      setError('API client not initialized');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const offset = (currentPage - 1) * pageSize;
      const params: PaginationParams = {
        limit: pageSize,
        offset: offset,
        search_string: searchString || ''
      };
      
      const data = await apiClient.cv.getArchivedCVs(params);
      setCvData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while fetching archived CV data';
      setError(errorMessage);
      console.error('Error fetching archived CV data:', err);
    } finally {
      setLoading(false);
    }
  }, [apiClient, currentPage, pageSize, searchString]);

  useEffect(() => {
    fetchCVData();
  }, [fetchCVData]);

  const refetch = useCallback(async () => {
    await fetchCVData();
  }, [fetchCVData]);

  // Pagination helpers
  const totalPages = Math.ceil(cvData.length / pageSize);

  // Reset to first page when page size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchString]);

  // Search handler
  const handleSearch = useCallback(() => {
    fetchCVData();
  }, [fetchCVData]);

  return {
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
  };
};
