/** Блок курсов валют (под новостями) */
function CurrencyRates({ rates }) {
  return (
    <div style={{ marginTop: '10px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {rates.map((item, idx) => (
        <div key={idx}>
          <strong>{item.currency}</strong> {item.value} <span style={{ color: 'green' }}>{item.change}</span>
        </div>
      ))}
    </div>
  );
}
export default CurrencyRates;