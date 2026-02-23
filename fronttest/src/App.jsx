import React, { useState } from 'react';
import { useUsers } from './hooks/useUsers';
import Filters from './components/Filters';
import UsersTable from './components/UsersTable';
import Pagination from './components/Pagination';
import UserModal from './components/UserModal';
import './App.css';

function App() {
  const {
    users,
    total,
    loading,
    error,
    page,
    search,
    gender,
    sortField,
    sortOrder,
    setSearch,
    setGender,
    handleSort,
    goToPage,
    totalPages,
  } = useUsers();

  const [selectedUser, setSelectedUser] = useState(null);

  if (loading && users.length === 0) {
    return <div className="loading">Загрузка...</div>;
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>;
  }

  return (
    <div className="container">
      <Filters
        search={search}
        gender={gender}
        onSearch={setSearch}
        onGender={setGender}
      />

      <UsersTable
        users={users}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        onRowClick={setSelectedUser}
      />

      {totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      )}

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}

export default App;