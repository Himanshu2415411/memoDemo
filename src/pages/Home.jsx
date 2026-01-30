import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="center">
      <h1>Experiment 1.4</h1>
      <div className="btn-group">
        <Link to="/easy">Easy</Link>
        <Link to="/medium">Medium</Link>
        <Link to="/hard">Hard</Link>
      </div>
    </div>
  );
}

export default Home;
