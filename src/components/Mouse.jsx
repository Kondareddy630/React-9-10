
import React, { useState } from 'react';

function Mouse() {

  const [position, setPosition] = useState({
    width: "20px",
    height: "20px",
    background: "red",
    borderRadius: "50%",
    display: "block",
    position: "absolute",
    left: "0px",
    top: "0px"
  });

  function getMouseDetails(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    setPosition({
      ...position,
      left: `${e.clientX - rect.left - 10}px`,
      top: `${e.clientY - rect.top - 10}px`
    });
  }

  return (
    <div className="container mt-5">

      <div
        style={{
          width: "600px",
          height: "300px",
          background: "lightgrey",
          boxShadow: "4px 4px 4px black",
          margin: "auto",
          borderRadius: "10px",
          position: "relative"
        }}
        onMouseMove={getMouseDetails}
      >

        <span style={position}></span>

      </div>

    </div>
  );
}

export default Mouse;
