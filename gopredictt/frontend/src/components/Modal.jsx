// src/components/Modal.js
import React from 'react';
import './Modal.css'; // Create this file for styling

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null; // Render nothing if the modal is closed

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>✖</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
