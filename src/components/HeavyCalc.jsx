import { useMemo, useState } from "react";

function HeavyCalc() {
  const [num, setNum] = useState(10);

  const result = useMemo(() => {
    let total = 0;
    for (let i = 0; i < 10000000; i++) {
      total += num;
    }
    return total;
  }, [num]);

  return (
    <>
      <h3>Result: {result}</h3>
      <button onClick={() => setNum(num + 1)}>Increase</button>
    </>
  );
}

export default HeavyCalc;
