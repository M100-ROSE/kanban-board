import { useState } from 'react';
import Card from './Card.jsx';

const COLUMNS = [
  { id: 1, title: 'A Fazer' },
  { id: 2, title: 'Fazendo' },
  { id: 3, title: 'Concluído' },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState(() =>
    COLUMNS.map((col) => ({ ...col, cards: [] }))
  );

  const [newCardText, setNewCardText] = useState('');

  const handleDragStart = (e, columnId, cardId) => {
    e.dataTransfer.setData('text/plain', `${columnId}|${cardId}`);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetColumnId) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (!data) return;
    const [srcColumnId, cardId] = data.split('|').map(Number);
    if (!srcColumnId || !cardId || srcColumnId === targetColumnId) return;

    let movedCard = null;
    setColumns((prev) => {
      const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
      const src = next.find((c) => c.id === srcColumnId);
      const idx = src ? src.cards.findIndex((c) => c.id === cardId) : -1;
      if (idx === -1) return prev;
      [movedCard] = src.cards.splice(idx, 1);
      const target = next.find((c) => c.id === targetColumnId);
      if (!target) return prev;
      target.cards.push(movedCard);
      return next;
    });
  };

  const addCard = () => {
    const text = newCardText.trim();
    if (!text) return;
    const newId = Date.now();
    setColumns((prev) =>
      prev.map((col) =>
        col.id === 1
          ? { ...col, cards: [...col.cards, { id: newId, text }] }
          : col
      )
    );
    setNewCardText('');
  };

  const deleteCard = (columnId, cardId) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          : col
      )
    );
  };

  return (
    <div className="kanban-board">
      <div className="board-header">
        <input
          type="text"
          placeholder="Título do novo card"
          value={newCardText}
          onChange={(e) => setNewCardText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addCard()}
        />
        <button type="button" className="add-card" onClick={addCard}>
          Adicionar no A Fazer
        </button>
      </div>
      {columns.map((col) => (
        <div
          key={col.id}
          className="column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, col.id)}
        >
          <h3>{col.title}</h3>
          <div className="cards">
            {col.cards.map((card) => (
              <Card
                key={card.id}
                text={card.text}
                columnId={col.id}
                cardId={card.id}
                onDragStart={handleDragStart}
                onDelete={deleteCard}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
