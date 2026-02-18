import React, { useState, useCallback, useMemo } from 'react';
import './App.css';
import RecordList from './components/RecordList';
import RecordForm from './components/RecordForm';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import Filters from './components/Filters';
import StatsDashboard from './components/StatsDashboard';
import Notification from './components/Notification';
import useMetadata from './hooks/useMetadata';
import useRecords from './hooks/useRecords';
import { ReactComponent as LogoIcon } from './assets/icons/logo.svg';
import { ReactComponent as PlusIcon } from './assets/icons/plus.svg';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notification, setNotification] = useState(null);


  const {
    departments,
    statuses,
    stats,
    refreshMetadata
  } = useMetadata();


  const {
    records,
    isLoading: isRecordsLoading,
    error: recordsError,
    filters,
    pagination,
    updateFilters,
    setPage,
    refreshRecords,
    deleteRecord
  } = useRecords();

  const handleCreateSuccess = useCallback(() => {
    refreshRecords();
    refreshMetadata();
    setNotification({ message: 'Record created successfully!', type: 'success' });
  }, [refreshRecords, refreshMetadata]);

  const handleDeleteRecord = useCallback((id) => {
    const record = records.find(r => r.id === id);
    setRecordToDelete(record);
    setIsDeleteModalOpen(true);
  }, [records]);

  const confirmDelete = useCallback(async () => {
    if (!recordToDelete) return;

    setIsDeleting(true);
    const result = await deleteRecord(recordToDelete.id);
    setIsDeleting(false);
    setIsDeleteModalOpen(false);
    setRecordToDelete(null);

    if (result.success) {
      setNotification({ message: 'Record deleted successfully!', type: 'success' });
      refreshMetadata();
    } else {
      setNotification({ message: result.error, type: 'error' });
    }
  }, [deleteRecord, recordToDelete, refreshMetadata]);

  const handleCloseModal = useCallback(() => setIsModalOpen(false), []);
  const handleOpenModal = useCallback(() => setIsModalOpen(true), []);
  const handleCloseNotification = useCallback(() => setNotification(null), []);

  const handleFilterChange = useCallback((key, value) => {
    updateFilters({ [key]: value });
  }, [updateFilters]);


  const paginationControls = useMemo(() => {
    if (pagination.totalPages <= 1) return null;

    return (
      <div className="mt-8 flex justify-center items-center space-x-4">
        <button
          disabled={pagination.page === 1}
          onClick={() => setPage(pagination.page - 1)}
          className={`px-4 py-2 border rounded-lg font-medium transition-colors ${pagination.page === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
        >
          Previous
        </button>
        <span className="text-sm font-medium text-gray-600">
          Page {pagination.page} of {pagination.totalPages}
        </span>
        <button
          disabled={pagination.page === pagination.totalPages}
          onClick={() => setPage(pagination.page + 1)}
          className={`px-4 py-2 border rounded-lg font-medium transition-colors ${pagination.page === pagination.totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
        >
          Next
        </button>
      </div>
    );
  }, [pagination.page, pagination.totalPages, setPage]);

  return (
    <div className="App min-h-screen pb-12">
      <header className="bg-white shadow-sm border-b border-gray-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                <span className="bg-blue-600 text-white p-2 rounded-lg mr-3">
                  <LogoIcon className="w-6 h-6" />
                </span>
                Clinical Records Management
              </h1>
              <p className="mt-1 text-sm text-gray-500 font-medium">Q-Centrix Assessment Application</p>
            </div>
            <button
              onClick={handleOpenModal}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-bold rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              New Record
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="fade-in">
          <StatsDashboard stats={stats} />

          <Filters
            search={filters.search}
            setSearch={(val) => handleFilterChange('search', val)}
            status={filters.status}
            setStatus={(val) => handleFilterChange('status', val)}
            department={filters.department}
            setDepartment={(val) => handleFilterChange('department', val)}
            departments={departments}
            statuses={statuses}
          />

          <RecordList
            records={records}
            isLoading={isRecordsLoading}
            error={recordsError}
            onDelete={handleDeleteRecord}
          />

          {paginationControls}
        </div>
      </main>

      <RecordForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleCreateSuccess}
        statuses={statuses}
        departments={departments}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        record={recordToDelete}
        isDeleting={isDeleting}
      />

      <Notification
        message={notification?.message}
        type={notification?.type}
        onClose={handleCloseNotification}
      />

      <footer className="mt-16 text-center text-gray-400 text-sm py-8 border-t border-gray-100">
        &copy; 2026 Q-Centrix Assessment. Built with ❤️ and React.
      </footer>
    </div>
  );
}

export default App;
