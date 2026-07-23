/** Блок телепрограммы – список передач */
import TVProgramItem from './TVProgramItem';

function TVProgram() {
  const programs = [
    { time: '02:00', title: 'THT. Best', channel: 'THT International' },
    { time: '02:15', title: 'Джинглики', channel: 'Карусель INT' },
    { time: '02:25', title: 'Наедине со всеми', channel: 'Первый' },
  ];

  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      <h4>Телепрограмма</h4>
      {programs.map((prog, idx) => (
        <TVProgramItem key={idx} {...prog} />
      ))}
    </div>
  );
}

export default TVProgram;