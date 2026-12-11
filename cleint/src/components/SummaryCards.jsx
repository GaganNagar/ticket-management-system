const SummaryCards = ({ tickets }) => {
  const total = tickets.length;
  const open = tickets.filter((t) => t.status === 'Open').length;
  const inProgress = tickets.filter((t) => t.status === 'In Progress').length;
  const resolved = tickets.filter((t) => t.status === 'Resolved').length;

  const cards = [
    { label: 'Total Tickets', value: total },
    { label: 'Open Tickets', value: open },
    { label: 'In Progress Tickets', value: inProgress },
    { label: 'Resolved Tickets', value: resolved },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className="summary-card">
          <div className="summary-label">{card.label}</div>
          <div className="summary-value">{card.value}</div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
