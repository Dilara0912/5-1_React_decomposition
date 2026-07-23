/** Блок "Посещаемое" – список часто посещаемых сайтов */
import VisitedItem from './VisitedItem';

function Visited() {
    // В реальном проекте этот список мог бы подгружаться из пользовательских настроек или истории посещений
  const items = [
    { title: 'Недвижимость', desc: 'о сталинках', link: '#' },
    { title: 'Маркет', desc: 'люстры и светильники', link: '#' },
    { title: 'Авто.ру', desc: 'привод 4х4 до 500 000', link: '#' },
  ];

  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '15px' }}>
      <h4>Посещаемое</h4>
      {items.map((item, idx) => (
        <VisitedItem key={idx} {...item} />
      ))}
    </div>
  );
}

export default Visited;