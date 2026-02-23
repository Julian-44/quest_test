import { useState, useEffect, useCallback, useRef } from 'react';

const API_BASE = 'https://dummyjson.com/users'; // http://localhost:8080/users
const LIMIT = 10;

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const abortControllerRef = useRef(null);

  useEffect(() => {
    setPage(0);
  }, [search, gender, sortField, sortOrder]);

  const fetchUsers = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError('');

    try {
      const skip = page * LIMIT;
      let url;
      if (search.trim()) {
        url = `${API_BASE}/search?q=${encodeURIComponent(search)}&limit=${LIMIT}&skip=${skip}`;
      } else {
        url = `${API_BASE}?limit=${LIMIT}&skip=${skip}`;
        if (gender) url += `&gender=${gender}`;
        if (sortField && sortOrder) url += `&sortBy=${sortField}&order=${sortOrder}`;
      }

      const res = await fetch(url, { signal: abortControllerRef.current.signal });
      if (!res.ok) throw new Error('Ошибка загрузки');
      const data = await res.json();
      setUsers(data.users || []);
      setTotal(data.total || 0);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, gender, sortField, sortOrder]);

  useEffect(() => {
    fetchUsers();
    return () => abortControllerRef.current?.abort();
  }, [fetchUsers]);

  const handleSort = useCallback((field) => {
    if (sortField === field) {
      if (sortOrder === 'asc') setSortOrder('desc');
      else if (sortOrder === 'desc') {
        setSortField('');
        setSortOrder('');
      }
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  }, [sortField, sortOrder]);

  const goToPage = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const totalPages = Math.ceil(total / LIMIT);

  return {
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
  };
};