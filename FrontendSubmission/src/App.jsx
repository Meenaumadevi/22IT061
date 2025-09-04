import React, { useState, useEffect } from "react";
import { loggingMiddleware } from "./middleware";
import UrlInput from "./components/UrlInput";
import UrlList from "./components/UrlList";
import Logs from "./components/Logs";

export default function App() {
  const [longUrl, setLongUrl] = useState("");
  const [urls, setUrls] = useState([]);
  const [logs, setLogs] = useState([]);

  // Load logs on first render
  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem("logs") || "[]");
    setLogs(storedLogs);
  }, []);

  // --- Shorten URL ---
  const shortenUrl = () => {
    if (!longUrl) return alert("Enter a URL!");

    const shortCode = Math.random().toString(36).substring(2, 7);
    const shortUrl = window.location.origin + "/s/" + shortCode;

    const newEntry = { shortUrl, longUrl };
    setUrls([...urls, newEntry]);

    loggingMiddleware("shorten", newEntry, logs, setLogs);

    setLongUrl("");
  };

  // --- Visit Short URL ---
  const visit = (shortUrl, longUrl) => {
    loggingMiddleware("visit", { shortUrl, longUrl }, logs, setLogs);
    window.open(longUrl, "_blank");
  };

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", margin: "20px" }}>
      <h1 style={{ color: "#311b92", textAlign: "center" }}>
        🌐 Frontend URL Shortener
      </h1>

      <UrlInput longUrl={longUrl} setLongUrl={setLongUrl} shortenUrl={shortenUrl} />
      <UrlList urls={urls} visit={visit} />
      <Logs logs={logs} />
    </div>
  );
}
