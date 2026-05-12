import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [incidents, setIncidents] = useState([]);

  const fetchIncidents = async () => {
    const res = await API.get("/api/incidents");
    setIncidents(res.data);
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Incident Dashboard</h1>

      {incidents.map((i: any) => (
        <div key={i.id} className="border p-3 mb-2">
          <h3>{i.title}</h3>
          <p>{i.severity} - {i.status}</p>
        </div>
      ))}
    </div>
  );
}