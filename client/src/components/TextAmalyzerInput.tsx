import { useState } from "react";

export default function Form() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Submitted:", answer);
    setAnswer("");
  }
  const [answer, setAnswer] = useState("");

  return (
    <div>
      <form>
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        ></input>
        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
      </form>
    </div>
  );
}
