import { useEffect, useState } from "react";
import "./App.css";

type RowData = {
  row_id: string;
  name: string;
  salary: number;
  department: string;
  _source: string;
  updated_at: string;
};

function App() {
  const [data, setData] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/sync/data")
      .then((res) => res.json())
      .then((rows: RowData[]) => {
        setData(rows);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading data...</p>;
  }

  return (
    <div className="container">
      <h1>Google Sheet ↔ MySQL Live Sync</h1>

      <table>
        <thead>
          <tr>
            <th>Row ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Department</th>
            <th>Source</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.row_id}>
              <td>{row.row_id.slice(0, 8)}...</td>
              <td>{row.name}</td>
              <td>{row.salary}</td>
              <td>{row.department}</td>
              <td>{row._source}</td>
              <td>{new Date(row.updated_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
