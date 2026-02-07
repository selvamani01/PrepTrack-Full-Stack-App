import { useState } from "react";
import API from "../api/axios";

export default function AddRecord() {
  const [form, setForm] = useState({
    subject: "",
    topic: "",
    result: "Success",
    score: "",
    difficulty: "Easy"
  });

  const userId = localStorage.getItem("userId");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await API.post("/records/add", { ...form, userId });
    alert("Record Added!");
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>Add Study Record</h2>

      <input name="subject" placeholder="Subject" onChange={handleChange} /><br/><br/>
      <input name="topic" placeholder="Topic" onChange={handleChange} /><br/><br/>

      <select name="result" onChange={handleChange}>
        <option>Success</option>
        <option>Fail</option>
      </select><br/><br/>

      <input name="score" placeholder="Score" onChange={handleChange} /><br/><br/>

      <select name="difficulty" onChange={handleChange}>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select><br/><br/>

      <button onClick={handleSubmit}>Add Record</button>
    </div>
  );
}