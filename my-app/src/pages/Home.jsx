import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>
          Integrity in <br />
          <span>Every Vote.</span>
        </h1>

        <p>
          The world's most transparent election monitoring system.
          Empowering citizens and analysts with real-time data.
        </p>

        <div style={{ marginTop: "24px" }}>
          <button className="btn-primary">Report an Incident</button>
          <button className="btn-outline" style={{ marginLeft: "12px" }}>
            Explore Live Map
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;