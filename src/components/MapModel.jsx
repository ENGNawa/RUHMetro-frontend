import "./modal.css";
import MapPicker from "./MapPicker";

export default function MapModel({ onClose, onSelect }) {
    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <b>Select location</b>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <MapPicker onSelect={onSelect} />
            </div>
        </div>
    );
}