import React, { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/analyze", formData);
      setResult(res.data.analysis);
    } catch (err) {
      setResult("Error analyzing image.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Image Analyzer</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Analyze</button>
      </form>
      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>AI Response:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;