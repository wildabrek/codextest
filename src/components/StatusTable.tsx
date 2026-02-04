type StatusRow = {
  name: string;
  city: string;
  score: string;
  status: 'Aktif' | 'Dikkat' | 'Gecikmiş';
  lastAudit: string;
};

type StatusTableProps = {
  rows: StatusRow[];
};

const StatusTable = ({ rows }: StatusTableProps) => {
  return (
    <table className="status-table">
      <thead>
        <tr>
          <th>Bayi</th>
          <th>Şehir</th>
          <th>Skor</th>
          <th>Durum</th>
          <th>Son Denetim</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>{row.name}</td>
            <td>{row.city}</td>
            <td>{row.score}</td>
            <td>
              <span className={`status-pill ${row.status.toLowerCase()}`}>{row.status}</span>
            </td>
            <td>{row.lastAudit}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StatusTable;
