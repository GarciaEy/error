"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      if (Math.random() > 0.5) {
        setError(new Error("Client Component Failed")); // triggers error.js
      } else {
        setData("Data Fetched Successfully");
      }

      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return;
  <div style={{ padding: "20px", color: "grey" }}>
    <h3>Client component is loading...</h3>
  </div>;

  if (error) throw error;
  return (
    <div style={{ padding: "20px" }}>
      <h2>{data}</h2>
      <p>Reload the page to see random error</p>
    </div>
  );
}
