import { useState } from "react";
import "./modal.css";

const Modal = ({ isOpen, onClose, onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleCreate = () => {
    if (!title.trim()) return;

    onCreate({
      title,
      description,
    });

    setTitle("");
    setDescription("");
    onClose();
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">Create Chat</h2>

        <div className="modal-body">
          <label>Project No.</label>
          <input
            type="text"
            placeholder="Enter chat title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Description (optional)</label>
          <textarea
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="modal-actions">
          <button className="btn cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button className="btn create" onClick={handleCreate}>
            Create
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default Modal;
