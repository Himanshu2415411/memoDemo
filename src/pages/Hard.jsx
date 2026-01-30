import React, { Suspense } from "react";

const Reports = React.lazy(() => import("../components/Reports"));

function Hard({ goBack }) {
  return (
    <>
      <h2>Hard – Lazy Loading</h2>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Reports />
      </Suspense>
      <button onClick={goBack}>Back</button>
    </>
  );
}

export default Hard;
