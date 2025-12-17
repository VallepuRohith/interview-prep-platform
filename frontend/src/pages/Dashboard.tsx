import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard() {
  const [problems, setProblems] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    api.get("/problems").then((res) => setProblems(res.data));
    api.get("/analytics/overview").then((res) => setAnalytics(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-red-500 text-2xl mb-4">Dashboard</h1>

      {analytics && (
        <div className="mb-4">
          <p>Total: {analytics.totalProblems}</p>
          <p>Solved: {analytics.solvedProblems}</p>
        </div>
      )}

      <ul>
        {problems.map((p) => (
          <li key={p._id} className="border p-2 mb-2">
            {p.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
