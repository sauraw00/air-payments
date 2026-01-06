import { useState, useEffect } from 'react';
import { QUERY_STATS, WEEK_DATA } from '../data/mockData';

/**
 * Custom hook to manage query statistics
 * Can be extended to fetch data from API
 */
const useQueryStats = () => {
  const [stats, setStats] = useState(QUERY_STATS);
  const [weekData, setWeekData] = useState(WEEK_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch stats (placeholder for API call)
  const fetchStats = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In real app, replace with:
      // const response = await fetch('/api/query-stats');
      // const data = await response.json();
      // setStats(data.stats);
      // setWeekData(data.weekData);
      
      setStats(QUERY_STATS);
      setWeekData(WEEK_DATA);
      setError(null);
    } catch (err) {
      setError('Failed to fetch query statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats on mount
  useEffect(() => {
    fetchStats();
  }, []);

  // Calculate totals
  const getTotalQueries = () => {
    return stats.reduce((acc, stat) => {
      if (stat.label === 'Total Queries') return stat.value;
      return acc;
    }, 0);
  };

  const getSolvedPercentage = () => {
    const total = getTotalQueries();
    const solved = stats.find(s => s.label === 'Solved Queries')?.value || 0;
    return total > 0 ? Math.round((solved / total) * 100) : 0;
  };

  return {
    stats,
    weekData,
    loading,
    error,
    refetch: fetchStats,
    getTotalQueries,
    getSolvedPercentage
  };
};

export default useQueryStats;