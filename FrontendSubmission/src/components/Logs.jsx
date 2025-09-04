// src/components/Logs.jsx
import React from "react";

export default function Logs({ logs }) {
  return (
    <div>
      <h3 style={{ marginTop: "20px", color: "#4a148c" }}>📜 Logs (Analytics)</h3>
      <div
        style={{
          background: "#fafafa",
          color: "#000",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ddd",
          maxHeight: "200px",
          overflowY: "auto"
        }}
      >
        {logs.length === 0 ? (
          <p>No logs yet.</p>
        ) : (
          logs.map((l, i) => (
            <p key={i}>
              <b style={{ color: "#6a11cb" }}>{l.timestamp}</b> —{" "}
              <span style={{ color: "#2575fc", fontWeight: "bold" }}>
                {l.action.toUpperCase()}
              </span>{" "}
              → {JSON.stringify(l.data)}
            </p>
          ))
        )}
      </div>
    </div>
  );
}
