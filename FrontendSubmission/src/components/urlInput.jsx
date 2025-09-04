// src/components/UrlInput.jsx
import React from "react";

export default function UrlInput({ longUrl, setLongUrl, shortenUrl }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <input
        type="text"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Enter long URL"
        style={{
          padding: "10px",
          width: "320px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          marginRight: "8px"
        }}
      />
      <button
        onClick={shortenUrl}
        style={{
          padding: "10px 15px",
          background: "linear-gradient(45deg, #6a11cb, #2575fc)",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Shorten
      </button>
    </div>
  );
}
