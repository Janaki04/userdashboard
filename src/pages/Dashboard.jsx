import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchUsers } from '../components/Data';
import UserTable from '../components/UserTable';
import UserCard from '../components/UserCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';

const LIST_ITEMS_PER_PAGE = 8;
const GRID_INITIAL_ITEMS = 6;
const GRID_INCREMENT = 6;

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [gridVisibleCount, setGridVisibleCount] = useState(GRID_INITIAL_ITEMS);

  const loadUserData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while fetching users.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  useEffect(() => {
    setCurrentPage(1);
    setGridVisibleCount(GRID_INITIAL_ITEMS);
  }, [searchTerm]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const getNestedValue = (obj, path) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const query = searchTerm.toLowerCase().trim();
        if (!query) return true;
        const matchesName = user.name?.toLowerCase().includes(query);
        const matchesEmail = user.email?.toLowerCase().includes(query);
        return matchesName || matchesEmail;
      })
      .sort((a, b) => {
        if (!sortConfig.key) return 0;
        const valA = (getNestedValue(a, sortConfig.key) || '').toString().toLowerCase();
        const valB = (getNestedValue(b, sortConfig.key) || '').toString().toLowerCase();

        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
  }, [users, searchTerm, sortConfig]);

  const totalPages = Math.ceil(filteredUsers.length / LIST_ITEMS_PER_PAGE) || 1;
  const paginatedListUsers = useMemo(() => {
    const start = (currentPage - 1) * LIST_ITEMS_PER_PAGE;
    return filteredUsers.slice(start, start + LIST_ITEMS_PER_PAGE);
  }, [filteredUsers, currentPage]);

  const visibleGridUsers = useMemo(() => {
    return filteredUsers.slice(0, gridVisibleCount);
  }, [filteredUsers, gridVisibleCount]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1 border-b border-gray-200">
          <div>
            <h1 className="text-start text-xl sm:text-2xl font-bold tracking-tight text-gray-900">User List Dashboard</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-lg border border-gray-300 bg-white p-1 shadow-xs">
              <button
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition ${
                  viewMode === 'list' 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                List
              </button>
              
              <button
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition ${
                  viewMode === 'grid' 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Grid
              </button>
            </div>

            <button
              onClick={loadUserData}
              disabled={loading}
              className="inline-flex items-center justify-center px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-xs hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              <svg
                className={`w-3.5 h-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>
        </header>

        {!loading && !error && users.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:max-w-md">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-9 pr-8 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <svg
                className="w-4 h-4 text-gray-400 absolute left-3 top-2.5 sm:top-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2 sm:top-2.5 text-xs text-gray-400 hover:text-gray-600 font-bold"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="text-xs text-gray-500">
              Showing <span className="font-semibold text-gray-900">{filteredUsers.length}</span> of {users.length} users
            </div>
          </div>
        )}

        {loading && <Loading />}

        {error && !loading && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800">Error Loading Data</h3>
              <p className="mt-0.5">{error}</p>
            </div>
            <button
              onClick={loadUserData}
              className="text-xs font-semibold uppercase tracking-wider text-red-800 hover:underline shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <EmptyState onRefresh={searchTerm ? () => setSearchTerm('') : loadUserData} />
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <div className="space-y-6">
            {viewMode === 'list' ? (
              <div className="space-y-4">
                <UserTable 
                  users={paginatedListUsers} 
                  sortConfig={sortConfig} 
                  onSort={handleSort} 
                />

                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-2">
                    <p className="text-xs sm:text-sm text-gray-600">
                      Showing{' '}
                      <span className="font-medium text-gray-900">
                        {(currentPage - 1) * LIST_ITEMS_PER_PAGE + 1}
                      </span>{' '}
                      to{' '}
                      <span className="font-medium text-gray-900">
                        {Math.min(currentPage * LIST_ITEMS_PER_PAGE, filteredUsers.length)}
                      </span>{' '}
                      of <span className="font-medium text-gray-900">{filteredUsers.length}</span> results
                    </p>

                    <div className="inline-flex items-center -space-x-px rounded-lg border border-gray-300 bg-white shadow-xs">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-l-lg disabled:opacity-40 disabled:cursor-not-allowed border-r border-gray-300"
                      >
                        Previous
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-1.5 text-xs font-medium border-r border-gray-300 last:border-r-0 transition ${
                            currentPage === pageNum
                              ? 'bg-indigo-600 text-white font-semibold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-r-lg disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleGridUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>

                <div className="flex flex-col items-center justify-center pt-2 space-y-2">
                  <p className="text-xs text-gray-500">
                    Showing {visibleGridUsers.length} of {filteredUsers.length} cards
                  </p>

                  <div className="flex items-center gap-3">
                    {visibleGridUsers.length < filteredUsers.length && (
                      <button
                        onClick={() => setGridVisibleCount((prev) => prev + GRID_INCREMENT)}
                        className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition shadow-xs"
                      >
                        See More (+{Math.min(GRID_INCREMENT, filteredUsers.length - visibleGridUsers.length)})
                      </button>
                    )}

                    {visibleGridUsers.length > GRID_INITIAL_ITEMS && (
                      <button
                        onClick={() => setGridVisibleCount(GRID_INITIAL_ITEMS)}
                        className="text-xs font-medium text-gray-500 hover:text-gray-700 underline transition"
                      >
                        Show Less
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}