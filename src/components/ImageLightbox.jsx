export default function ImageLightbox({ src, onClose }) {
    return (
        <div className="lightbox-bg" onClick={onClose}>
            <img className="lightbox-img" src={src} alt="" onClick={(e) => e.stopPropagation()} />
            <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
    );
}