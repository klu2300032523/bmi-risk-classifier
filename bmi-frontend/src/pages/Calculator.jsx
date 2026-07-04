import { useState } from "react";
import axios from "axios";
function WellnessPlan({ category }) {
  const plans = {
    Underweight: {
      title: "Healthy Weight-Gain Guidance",
      diet: [
        "Eat regular meals with calorie-dense, nutritious foods such as nuts, seeds, milk, eggs, bananas, rice, and whole grains.",
        "Include protein in each meal: eggs, chicken, fish, paneer, dal, curd, or legumes.",
        "Add healthy snacks between meals, such as fruit with nuts or curd.",
        "Avoid relying mainly on sugary drinks and processed foods for weight gain.",
      ],
      exercise: [
        "Do strength training 2 to 3 days per week using bodyweight exercises or light weights.",
        "Try squats, push-ups, lunges, rows, and resistance-band exercises.",
        "Keep long, intense cardio sessions limited if weight gain is your goal.",
        "Sleep well and increase activity gradually.",
      ],
    },

    Normal: {
      title: "Healthy Weight Maintenance Guidance",
      diet: [
        "Build meals around vegetables, fruits, whole grains, protein, and healthy fats.",
        "Include protein sources such as eggs, dal, chicken, fish, paneer, tofu, or curd.",
        "Drink enough water and limit highly processed foods and sugary drinks.",
        "Follow regular meal timing and portion awareness.",
      ],
      exercise: [
        "Aim for at least 150 minutes of moderate activity per week.",
        "Walk, cycle, jog, swim, or play a sport regularly.",
        "Do strength training at least 2 days per week.",
        "Include mobility or stretching exercises for flexibility.",
      ],
    },

    Overweight: {
      title: "Gradual Weight-Management Guidance",
      diet: [
        "Prioritize vegetables, fruits, protein, pulses, whole grains, and high-fiber foods.",
        "Reduce portion sizes gradually instead of skipping meals.",
        "Limit fried foods, bakery items, sugary drinks, and frequent high-calorie snacks.",
        "Choose protein-rich meals to help fullness: eggs, chicken, fish, dal, paneer, tofu, or curd.",
      ],
      exercise: [
        "Start with brisk walking for 30 minutes on most days.",
        "Add strength training 2 to 3 days per week to support muscle mass.",
        "Increase daily movement: stairs, short walks, and less sitting time.",
        "Begin slowly and increase duration based on comfort and fitness level.",
      ],
    },

    Obese: {
      title: "Structured Weight-Management Guidance",
      diet: [
        "Focus on balanced meals with vegetables, lean protein, pulses, whole grains, and fruit.",
        "Reduce sugary drinks, fried foods, packaged snacks, and oversized portions.",
        "Plan meals and snacks to avoid frequent impulse eating.",
        "Consider consulting a registered dietitian or healthcare professional for an individualized plan.",
      ],
      exercise: [
        "Begin with low-impact activities such as walking, cycling, swimming, or chair exercises.",
        "Aim to build toward regular weekly activity gradually.",
        "Add supervised or comfortable strength exercises 2 to 3 days per week.",
        "Consult a healthcare professional before starting intense exercise, especially if you have pain, breathing issues, diabetes, blood pressure concerns, or other conditions.",
      ],
    },
  };

  const plan = plans[category] || plans.Normal;

  return (
    <div className="wellness-plan">
      <p className="tag">PERSONALIZED WELLNESS GUIDANCE</p>
      <h2>{plan.title}</h2>

      <div className="wellness-grid">
        <div className="wellness-section">
          <h3>Diet Suggestions</h3>
          <ul>
            {plan.diet.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="wellness-section">
          <h3>Exercise Suggestions</h3>
          <ul>
            {plan.exercise.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="wellness-disclaimer">
        These are general wellness suggestions, not a medical diagnosis or personalized treatment plan. Consult a qualified healthcare professional for individual advice.
      </p>
    </div>
  );
}

function Calculator() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    heightCm: "",
    weightKg: "",
    waistCm: "",
    populationType: "Asian",
  });

  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    const user = JSON.parse(localStorage.getItem("healthBmiUser"));

if (!user) {
  setMessage("Please login first.");
  return;
}

    try {
      const response = await axios.post(
        `http://localhost:8080/api/bmi/calculate?userId=${user.userId}`,
        {
          name: formData.name,
          age: Number(formData.age),
          gender: formData.gender,
          heightCm: Number(formData.heightCm),
          weightKg: Number(formData.weightKg),
          waistCm: Number(formData.waistCm),
          populationType: formData.populationType,
        }
      );

      setResult(response.data);
      setMessage("Patient record saved successfully.");

      setFormData({
        name: "",
        age: "",
        gender: "",
        heightCm: "",
        weightKg: "",
        waistCm: "",
        populationType: "Asian",
      });
    } catch (error) {
      setMessage("Unable to save record. Check whether backend is running.");
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <p className="tag">BMI ASSESSMENT</p>
        <h1>BMI & Cardiometabolic Risk Calculator</h1>
        <p>Enter details to calculate and save a health guidance record.</p>
      </div>

      <form className="bmi-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Patient Name" value={formData.name} onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" min="1" value={formData.age} onChange={handleChange} required />

        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input type="number" name="heightCm" placeholder="Height in cm" min="1" step="0.1" value={formData.heightCm} onChange={handleChange} required />
        <input type="number" name="weightKg" placeholder="Weight in kg" min="1" step="0.1" value={formData.weightKg} onChange={handleChange} required />
        <input type="number" name="waistCm" placeholder="Waist circumference in cm" min="1" step="0.1" value={formData.waistCm} onChange={handleChange} required />

        <select name="populationType" value={formData.populationType} onChange={handleChange}>
          <option value="Asian">Asian Population</option>
          <option value="General">General Population</option>
        </select>

        <button type="submit">Calculate and Save</button>
      </form>

      {message && <p className="message">{message}</p>}

      {result && (
  <>
    <div className="result-card">
      <h2>Health Result</h2>
      <p><strong>Patient:</strong> {result.name}</p>
      <p><strong>BMI:</strong> {result.bmi}</p>
      <p><strong>BMI Category:</strong> {result.bmiCategory}</p>
      <p><strong>Risk Level:</strong> {result.riskLevel}</p>
      <p><strong>Recommendation:</strong> {result.recommendation}</p>
    </div>

    <WellnessPlan category={result.bmiCategory} />
  </>
)}
    </div>
  );
}

export default Calculator;