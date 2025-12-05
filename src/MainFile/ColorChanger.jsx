import React from "react";
import { useState } from "react";

const ColorChanger = () => {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "background-color 0.5s ease",
      }}
    >

   <div className="flex gap-4">
        <button
          onClick={() => setBgColor("red")}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Red
        </button>

        <button
          onClick={() => setBgColor("green")}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Green
        </button>

        <button
          onClick={() => setBgColor("blue")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Blue
        </button>

        <button
          onClick={() => setBgColor("yellow")}
          className="px-4 py-2 bg-yellow-400 text-black rounded-lg"
        >
          Yellow
        </button>
      </div>
    </div>
  );
};

export default ColorChanger;
