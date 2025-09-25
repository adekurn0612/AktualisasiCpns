import React, { useEffect, useState } from "react";
import "./App.css";

const domains = [
  "https://google.com",
  "https://facebook.com",
  "https://github.com",
  "https://example.com",
  "https://bkpsdm.bengkulu.com" // tambahan domain
];

export default function App() {
  const [sites, setSites] = useState([]);

  const checkDomains = async () => {
    const results = await Promise.all(
      domains.map(async (domain) => {
        const start = Date.now();
        try {
          // pakai HEAD biar ringan, fallback GET
          const response = await fetch(domain, { method: "HEAD", mode: "no-cors" });
          const latency = Date.now() - start;
          // meskipun no-cors, kita anggap selalu UP kalau tidak throw error
          return {
            url: domain,
            status: "UP",
            latency: latency + " ms",
            checkedAt: new Date().toLocaleTimeString(),
          };
        } catch (err) {
          return {
            url: domain,
            status: "DOWN",
            latency: "-",
            checkedAt: new Date().toLocaleTimeString(),
          };
        }
      })
    );
    setSites(results);
  };

  useEffect(() => {
    checkDomains();
    const interval = setInterval(checkDomains, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>🌐 Website Monitoring</h1>
      <button onClick={checkDomains}>Refresh</button>
      <table>
        <thead>
          <tr>
            <th>URL</th>
            <th>Status</th>
            <th>Latency</th>
            <th>Last Checked</th>
          </tr>
        </thead>
        <tbody>
          {sites.map((site, i) => (
            <tr key={i}>
              <td>{site.url}</td>
              <td className={site.status === "UP" ? "cell-up" : "cell-down"}>
                {site.status}
              </td>
              <td>{site.latency}</td>
              <td>{site.checkedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
