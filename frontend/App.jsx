import { useState } from "react";

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const pingBackend = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const res = await fetch("/api/ping");
      const data = await res.json();
      setResponse(data.message);
    } catch (err) {
      setResponse("Error contacting backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>Fullstack Deploy Test</h1>
      <button type="button" onClick={pingBackend} disabled={loading}>
        {loading ? "Pinging..." : "Ping Backend"}
      </button>
      {response && (
        <div style={{ marginTop: 16 }}>
          <strong>Response:</strong> {response}
        </div>
      )}
    </div>
  );
}

export default App;
