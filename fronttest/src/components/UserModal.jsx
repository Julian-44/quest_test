import React from 'react';

const UserModal = ({ user, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{user.lastName} {user.firstName} {user.maidenName}</h2>
        <div className="modal-body">
          <img src={user.image} alt="avatar" className="avatar" />
          <div className="details">
            <p><strong>Возраст:</strong> {user.age}</p>
            <p><strong>Пол:</strong> {user.gender === 'male' ? 'Мужской' : 'Женский'}</p>
            <p><strong>Телефон:</strong> {user.phone}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Рост:</strong> {user.height} см</p>
            <p><strong>Вес:</strong> {user.weight} кг</p>
            <p><strong>Адрес:</strong><br />
              {user.address?.address}, {user.address?.city},<br />
              {user.address?.state}, {user.address?.country},<br />
              индекс: {user.address?.postalCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModal;