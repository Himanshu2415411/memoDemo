import { useState } from "react";
import Display from "../components/Display";

function Easy({ goBack }) {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Easy – React.memo</h2>
      <Display value={count} />
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={goBack}>Back</button>
    </>
  );
}

export default Easy;
