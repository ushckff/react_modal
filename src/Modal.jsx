import React from "react";

const Modal = ({ isOpen, title, onClose, children }) => {
  return (
    <div className={isOpen ? "modal-able" : "modal-disable"} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="modal__btn">
          X
        </button>
        <div className="modal__container">
          <h1 className="modal__title">{title}</h1>
          <div className="modal__desc">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
