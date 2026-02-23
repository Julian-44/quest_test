import React from 'react';

const Filters = ({ search, gender, onSearch, onGender }) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Поиск по имени, email, стране..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select value={gender} onChange={(e) => onGender(e.target.value)}>
        <option value="">Все</option>
        <option value="male">Мужской</option>
        <option value="female">Женский</option>
      </select>
    </div>
  );
};

export default Filters;