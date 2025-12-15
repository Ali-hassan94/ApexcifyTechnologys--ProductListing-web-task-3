import React, { useEffect, useState } from "react";

function GoogleSheetData() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const SHEET_ID = "1LzZ_cLzP3FFCP24ezV99HzJKmkPVyEvkQjbIVdpj2aM"; 
      const RANGE = "Sheet1!A1:C10"; 
      const API_KEY = "AIzaSyBDkyjJYkTMFBN0UtZEDmwxzLqBiXZytnw";  // ✅ just string

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      setRows(data.values || []);
    }

    fetchData();
  }, []);

  return (
    <div>
      <h2>Google Sheets Data</h2>
      <ul>
        {rows.map((row, i) => (
          <li key={i}>{row.join(" | ")}</li>
        ))}
      </ul>
    </div>
  );
}

export default GoogleSheetData;
