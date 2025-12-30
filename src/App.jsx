import { useState } from "react";
import "./App.css";

function App() {
  const [age, setAge] = useState(25);
  let [gender, setGender] = useState("");
  let [height, setHeight] = useState("");
  let [weight, setWeight] = useState("");
  const [result, setResult] = useState("");

  function handleCalculate() {
    height = height / 100;
    height *= height;
    let BMI = weight / height;
    setResult(BMI);
  }

  function handleClear() {
    // clear all field
    setWeight("");
    setHeight("");
    setAge("");
  }

  return (
    <div>
      Age
      <input
        type="text"
        placeholder="enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br />
      <br />
      Gender
      <input
        type="radio"
        value="male"
        checked={gender === "male"}
        onChange={(e) => setGender(e.target.value)}
      />
      Male
      <input
        type="radio"
        value="female" // radio button creation
        checked={gender === "female"} // assigning value to radio button
        onChange={(e) => setGender(e.target.value)}
      />
      Female
      <br />
      <br />
      Height
      <input
        type="text"
        placeholder="Enter Height in cm"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <br />
      Weight
      <input
        type="text"
        placeholder="Enter Weight in kg"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleCalculate}>Calculate</button>
      <br />
      <br />
      <button onClick={handleClear}>Clear</button>
      <br />
      <br />
      Result is: {(Math.round(result * 100) / 100).toFixed(2)}{" "}
      {/* showing result trhough state changes */}
    </div>
  );
}

export default App;
