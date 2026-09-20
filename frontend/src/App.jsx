import { useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [file, setFile] = useState(null);

  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadAssignment = async () => {
    if (!student || !registerNo || !file) {
      alert("Please enter Student Name, Register Number and select a file.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("student", student);
    formData.append("registerNo", registerNo);
    formData.append("assignment", file);

    try {
      const response = await fetch("https://osi-assignment-simulation.onrender.com/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();

      setResult(data);
      setPage(2);

    } catch (error) {
      console.error(error);
      alert("Upload failed. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const nextPage = () => {
    setPage(page + 1);
  };

  const previousPage = () => {
    setPage(page - 1);
  };

  const startAgain = () => {
    setStudent("");
    setRegisterNo("");
    setFile(null);
    setResult(null);
    setPage(1);
  };

  return (
    <div className="app">

      <div className="container">

        {/* PAGE 1 - UPLOAD */}

        {page === 1 && (
          <div className="page">

            <h1>Student Assignment Upload</h1>

            <p className="subtitle">
              OSI Model Simulation
            </p>

            <div className="card">

              <input
                type="text"
                placeholder="Student Name"
                value={student}
                onChange={(e) => setStudent(e.target.value)}
              />

              <input
                type="text"
                placeholder="Register Number"
                value={registerNo}
                onChange={(e) => setRegisterNo(e.target.value)}
              />

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
              />

              {file && (
                <p className="file-name">
                  Selected: {file.name}
                </p>
              )}

              <button
                onClick={uploadAssignment}
                disabled={loading}
              >
                {loading ? "Uploading..." : "Upload Assignment"}
              </button>

            </div>

          </div>
        )}


        {/* PAGE 2 - ENCAPSULATION */}

        {page === 2 && result && (
          <div className="page">

            <h1>OSI Encapsulation</h1>

            <p className="subtitle">
              Data Processing at Client PC
            </p>

            <div className="layers">

              <div className="layer">
                <b>7. Application Layer</b>
                <span>Assignment Upload Request</span>
              </div>

              <div className="layer">
                <b>6. Presentation Layer</b>
                <span>Data Formatting</span>
              </div>

              <div className="layer">
                <b>5. Session Layer</b>
                <span>Session Management</span>
              </div>

              <div className="layer">
                <b>4. Transport Layer</b>
                <span>Reliable Data Transfer</span>
              </div>

              <div className="layer">
                <b>3. Network Layer</b>
                <span>IP Addressing & Routing</span>
              </div>

              <div className="layer">
                <b>2. Data Link Layer</b>
                <span>MAC Addressing & Framing</span>
              </div>

              <div className="layer">
                <b>1. Physical Layer</b>
                <span>Bits Transmission</span>
              </div>

            </div>

            <button onClick={nextPage}>
              Next →
            </button>

          </div>
        )}


        {/* PAGE 3 - TRANSMISSION */}

        {page === 3 && (
          <div className="page">

            <h1>Transmission</h1>

            <p className="subtitle">
              Assignment Data Transmission
            </p>

            <div className="network-flow">

              <div className="network-box">
                <div className="icon">💻</div>
                <h2>Client PC</h2>
                <p>Assignment Sender</p>
              </div>

              <div className="arrow">→</div>

              <div className="network-box">
                <div className="icon">🌐</div>
                <h2>Network</h2>
                <p>Packet Transmission</p>
              </div>

              <div className="arrow">→</div>

              <div className="network-box">
                <div className="icon">🖥️</div>
                <h2>College Server</h2>
                <p>Assignment Receiver</p>
              </div>

            </div>

            <div className="buttons">

              <button
                className="secondary"
                onClick={previousPage}
              >
                ← Back
              </button>

              <button onClick={nextPage}>
                Next →
              </button>

            </div>

          </div>
        )}


        {/* PAGE 4 - DECAPSULATION */}

        {page === 4 && (
          <div className="page">

            <h1>OSI Decapsulation</h1>

            <p className="subtitle">
              Data Processing at College Server
            </p>

            <div className="layers">

              <div className="layer">
                <b>1. Physical Layer</b>
                <span>Bits Received</span>
              </div>

              <div className="layer">
                <b>2. Data Link Layer</b>
                <span>Frame Decoded</span>
              </div>

              <div className="layer">
                <b>3. Network Layer</b>
                <span>IP Address Verified</span>
              </div>

              <div className="layer">
                <b>4. Transport Layer</b>
                <span>Data Reassembled</span>
              </div>

              <div className="layer">
                <b>5. Session Layer</b>
                <span>Session Maintained</span>
              </div>

              <div className="layer">
                <b>6. Presentation Layer</b>
                <span>Data Decoded</span>
              </div>

              <div className="layer">
                <b>7. Application Layer</b>
                <span>Assignment Received</span>
              </div>

            </div>

            <div className="buttons">

              <button
                className="secondary"
                onClick={previousPage}
              >
                ← Back
              </button>

              <button onClick={nextPage}>
                Next →
              </button>

            </div>

          </div>
        )}


        {/* PAGE 5 - SUCCESS */}

        {page === 5 && result && (
          <div className="page">

            <div className="success-page">

              <div className="success-icon">
                ✅
              </div>

              <h1>
                Assignment Successfully Uploaded
              </h1>

              <div className="details">

                <p>
                  <b>Student:</b> {result.student}
                </p>

                <p>
                  <b>Register Number:</b>{" "}
                  {result.registerNo}
                </p>

                <p>
                  <b>File:</b> {result.file}
                </p>

              </div>

              <button onClick={startAgain}>
                Start Again
              </button>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;