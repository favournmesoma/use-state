import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Minejsx() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setData(res.data.slice(0, 5));
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
      });
  });

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          backgroundColor: "blue",
          justifyContent: "center",
          margin: "20px",
          // padding: "20px",
        }}
      >
        <p>Above</p>
        {data.map((returnedDat) => ( 
        <div key={returnedDat.id} style={{ border: "2px solid black", padding: "10px", backgroundColor: "white", width: "200px" }}>
          <h3 style={{color: "black"}}>{returnedDat.title}</h3>
          <p>{returnedDat.body}</p>
        </div>
        ))}
      </div>
    </>
  );
}
