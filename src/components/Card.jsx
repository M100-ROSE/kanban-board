export default function Card({ text, columnId, cardId, onDragStart, onDelete }) {
  return (
    <div
      className="card"
      draggable="true"
      onDragStart={(e) => onDragStart(e, columnId, cardId)}
    >
      <span>{text}</span>
      <button
        type="button"
        className="card-delete"
        aria-label="Excluir card"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(columnId, cardId);
        }}
      >
        ×
      </button>
    </div>
  );
}
