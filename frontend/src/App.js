import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [size, setSize] = useState("Small");
  const [capacity, setCapacity] = useState([]);
  const [packages, setPackages] = useState([]);

  const API = "http://localhost:5000";

  const fetchData = async () => {
    const cap = await axios.get(`${API}/capacity`);
    const pkg = await axios.get(`${API}/packages`);
    setCapacity(cap.data);
    setPackages(pkg.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addPackage = async () => {
    await axios.post(`${API}/packages`, { size });
    fetchData();
  };

  const removePackage = async (id) => {
    await axios.delete(`${API}/packages/${id}`);
    fetchData();
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", background: "#f5f5f5", minHeight: "100vh" }}>
      
      <h1 style={{ textAlign: "center" }}>📦 Warehouse System</h1>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <select 
          onChange={(e) => setSize(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        >
          <option>Small</option>
          <option>Medium</option>
          <option>Large</option>
        </select>

        <button 
          onClick={addPackage}
          style={{ padding: "8px 15px", background: "#4CAF50", color: "white", border: "none", cursor: "pointer" }}
        >
          Add Package
        </button>
      </div>

      <h2>📊 Capacity</h2>
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        {capacity.map((c) => (
          <div 
            key={c.size} 
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)",
              width: "120px",
              textAlign: "center"
            }}
          >
            <h3>{c.size}</h3>
            <p>{c.used_capacity}/{c.total_capacity}</p>
          </div>
        ))}
      </div>

      <h2>📦 Packages</h2>
      <div style={{ background: "white", padding: "15px", borderRadius: "8px" }}>
        {packages.length === 0 && <p>No packages</p>}

        {packages.map((p) => (
          <div 
            key={p.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              borderBottom: "1px solid #eee"
            }}
          >
            <span>ID: {p.id} | {p.size}</span>
            <button 
              onClick={() => removePackage(p.id)}
              style={{ background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;