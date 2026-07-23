/** Одна передача: время, название, канал (все через props) */
function TVProgramItem({ time, title, channel }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '3px' }}>
      <span style={{ minWidth: '50px' }}>{time}</span>
      <a href="#">{title}</a>
      <span style={{ color: '#888' }}>{channel}</span>
    </div>
  );
}

export default TVProgramItem;