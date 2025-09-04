// src/components/UrlList.jsx
import React from "react";

export default function UrlList({ urls, visit }) {
  return (
    <div>
      <h3 style={{ marginTop: "20px", color: "#4a148c" }}>🔗 Shortened URLs</h3>
      {urls.map((u, i) => (
        <p key={i}>
          <a
            href="#"
            onClick={() => visit(u.shortUrl, u.longUrl)}
            style={{
              color: "#009688",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            {u.shortUrl}
          </a>{" "}
          → <span style={{ color: "#555" }}>{u.longUrl}</span>
        </p>
      ))}
    </div>
  );
}
