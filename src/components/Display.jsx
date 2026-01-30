import React from "react";

const Display = React.memo(({ value }) => {
  console.log("Child Rendered");
  return <h2>Value: {value}</h2>;
});

export default Display;
