// Frontend UI for Exam Portal - Pull Request Test
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  // Questions
  const questions = [
    "What is React?",
    "Explain Virtual DOM.",
    "What is Express.js?",
    "Difference between SQL & NoSQL?",
    "What is REST API?"
  ];

  const [student, setStudent] = useState({
    name: "",
    answers: ["", "", "", "", ""],
  });

  const [responseData, setResponseData] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Handle Name
  const handleNameChange = (e) => {
    setStudent({ ...student, name: e.target.value });
  };

  // Handle Answers
  const handleAnswerChange = (index, value) => {
    const updated = [...student.answers];
    updated[index] = value;
    setStudent({ ...student, answers: updated });
  };

  // Submit Function
  const submitExam = async () => {
    if (submitted) return;

    try {
      const res = await axios.post("http://localhost:5000/submit", student);

      toast.success("Exam Submitted Successfully ✅");

      setResponseData({
        bookingId: res.data.bookingId,
        name: student.name,
        answers: student.answers,
      });

      setSubmitted(true);
    } catch (err) {
      toast.error("Submission Failed ❌");
    }
  };

  // ✅ AUTO SUBMIT AFTER 5 SEC IDLE
// ✅ AUTO SUBMIT AFTER 5 SEC OF NO TYPING (even if incomplete)
useEffect(() => {
  if (!student.name || submitted) return;

  const timer = setTimeout(() => {
    submitExam();
  }, 5000); // 5 sec idle

  return () => clearTimeout(timer);
}, [student]);

  return (
    <div className="exam-container">
      <h2>📝 Student Exam Form</h2>

      <input
        type="text"
        placeholder="Enter your name"
        onChange={handleNameChange}
        disabled={submitted}
      />

      {questions.map((q, i) => (
        <div key={i} className="question">
          <label>{q}</label>
          <textarea
            onChange={(e) => handleAnswerChange(i, e.target.value)}
            disabled={submitted}
          />
        </div>
      ))}

      <button onClick={submitExam} disabled={submitted}>
        {submitted ? "Submitted ✔" : "Submit Exam"}
      </button>

      <ToastContainer position="top-right" autoClose={2000} />

      {responseData && (
        <div className="success-card">
          <h3>🎉 Submission Successful!</h3>
          <p><b>Examination ID:</b> {responseData.bookingId}</p>
          <p><b>Name:</b> {responseData.name}</p>

          <div className="answer-list">
  {questions.map((q, i) => (
    <div key={i} className="qa-block">
      <p><strong>Q{i + 1}. {q}</strong></p>
      <p className={responseData.answers[i] ? "answer answered" : "answer not-answered"}>
  Answer: {responseData.answers[i] || "Not Answered"}
</p>

    </div>
  ))}
</div>

        </div>
      )}
    </div>
  );
}

export default App;
