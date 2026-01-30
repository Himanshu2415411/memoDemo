import HeavyCalc from "../components/HeavyCalc";

function Medium({ goBack }) {
  return (
    <>
      <h2>Medium – useMemo</h2>
      <HeavyCalc />
      <button onClick={goBack}>Back</button>
    </>
  );
}

export default Medium;
