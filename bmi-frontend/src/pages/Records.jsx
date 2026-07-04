import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function getWellnessPlan(category) {
  const plans = {
    Underweight: {
      diet: [
        "Eat regular meals with nutritious calorie-dense foods.",
        "Include protein: eggs, chicken, fish, paneer, dal, curd, or legumes.",
        "Add healthy snacks such as fruit with nuts or curd.",
        "Include whole grains, milk, bananas, nuts, and seeds.",
      ],
      exercise: [
        "Do strength training 2 to 3 days per week.",
        "Try squats, push-ups, lunges, and resistance-band exercises.",
        "Keep very long cardio sessions limited if weight gain is the goal.",
        "Sleep well and increase activity gradually.",
      ],
    },
    Normal: {
      diet: [
        "Eat vegetables, fruits, whole grains, protein, and healthy fats.",
        "Include protein in every meal: eggs, dal, chicken, fish, paneer, tofu, or curd.",
        "Drink enough water and limit sugary drinks.",
        "Maintain regular meal timing and balanced portions.",
      ],
      exercise: [
        "Aim for 150 minutes of moderate activity each week.",
        "Walk, cycle, jog, swim, or play a sport regularly.",
        "Do strength training at least 2 days per week.",
        "Include stretching or yoga for flexibility.",
      ],
    },
    Overweight: {
      diet: [
        "Prioritize vegetables, fruits, protein, pulses, and whole grains.",
        "Reduce portion sizes gradually instead of skipping meals.",
        "Limit fried foods, bakery items, sugary drinks, and packaged snacks.",
        "Choose protein-rich meals to stay full for longer.",
      ],
      exercise: [
        "Start brisk walking for 30 minutes on most days.",
        "Add strength training 2 to 3 days per week.",
        "Use stairs and take short walking breaks during the day.",
        "Increase exercise duration gradually.",
      ],
    },
    Obese: {
      diet: [
        "Focus on vegetables, lean protein, pulses, whole grains, and fruits.",
        "Reduce sugary drinks, fried foods, packaged snacks, and oversized portions.",
        "Plan meals and snacks to avoid impulse eating.",
        "Consult a dietitian for a personalized meal plan if possible.",
      ],
      exercise: [
        "Start with low-impact activity: walking, cycling, swimming, or chair exercises.",
        "Increase weekly activity slowly based on comfort.",
        "Add comfortable strength exercises 2 to 3 days per week.",
        "Consult a healthcare professional before intense exercise if needed.",
      ],
    },
  };

  return plans[category] || plans.Normal;
}

function Records() {
  const [records, setRecords] = useState([]);
  const [openPlanId, setOpenPlanId] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("healthBmiUser"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/bmi/records?userId=${user.userId}`
      );

      if (!response.ok) {
        throw new Error("Unable to load records");
      }

      const data = await response.json();
      setRecords(data);
    } catch (error) {
      setMessage("Unable to load BMI records.");
    }
  };

  const deleteRecord = async (recordId) => {
    const confirmed = window.confirm(
      "Do you want to permanently delete this BMI record?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/bmi/records/${recordId}?userId=${user.userId}`,
        {
          method: "DELETE",
        }
      );

      const text = await response.text();

      if (!response.ok) {
        setMessage(text || "Unable to delete the record.");
        return;
      }

      setRecords((currentRecords) =>
        currentRecords.filter((record) => record.id !== recordId)
      );

      setOpenPlanId(null);
      setMessage("BMI record deleted successfully.");
    } catch (error) {
      setMessage("Server error while deleting the record.");
    }
  };

  const downloadRecord = (record) => {
    const plan = getWellnessPlan(record.bmiCategory);

    const report = `HealthBMI - BMI Assessment Report

Date: ${new Date(record.createdAt).toLocaleString()}
BMI: ${record.bmi}
Category: ${record.bmiCategory}
Risk Level: ${record.riskLevel}
Recommendation: ${record.recommendation}

Diet Suggestions:
${plan.diet.map((item) => `- ${item}`).join("\n")}

Exercise Suggestions:
${plan.exercise.map((item) => `- ${item}`).join("\n")}

Note:
These are general wellness suggestions and not a medical prescription.
`;

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `HealthBMI_Record_${record.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="records-page">
      <section className="page-heading">
        <p className="tag">MY HEALTH HISTORY</p>
        <h1>My BMI Records</h1>
        <p>Only BMI assessments saved under your account are shown here.</p>
      </section>

      {message && <p className="record-message">{message}</p>}

      <div className="table-wrapper">
        {records.length === 0 ? (
          <p className="empty-records">
            No BMI records found. Calculate your BMI to create your first record.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>BMI</th>
                <th>Category</th>
                <th>Risk</th>
                <th>Recommendation</th>
                <th>Plan</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => {
                const plan = getWellnessPlan(record.bmiCategory);
                const isOpen = openPlanId === record.id;

                return (
                  <>
                    <tr key={record.id}>
                      <td>
                        {record.createdAt
                          ? new Date(record.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                      <td>{record.bmi}</td>
                      <td>{record.bmiCategory}</td>
                      <td>{record.riskLevel}</td>
                      <td>{record.recommendation}</td>

                      <td>
                        <button
                          className="icon-button view-button"
                          title="View diet and exercise plan"
                          onClick={() =>
                            setOpenPlanId(isOpen ? null : record.id)
                          }
                        >
                          👁
                        </button>
                      </td>

                      <td>
                        <div className="record-actions">
                          <button
                            className="icon-button download-button"
                            title="Download BMI report"
                            onClick={() => downloadRecord(record)}
                          >
                            ⬇
                          </button>

                          <button
                            className="icon-button delete-button"
                            title="Delete BMI record"
                            onClick={() => deleteRecord(record.id)}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isOpen && (
                      <tr key={`plan-${record.id}`}>
                        <td colSpan="7">
                          <div className="record-plan">
                            <button
                              className="close-plan"
                              onClick={() => setOpenPlanId(null)}
                            >
                              ×
                            </button>

                            <div className="record-plan-grid">
                              <div>
                                <h3>🍽 Daily Diet Plan</h3>
                                <ul>
                                  {plan.diet.map((item, index) => (
                                    <li key={index}>{item}</li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h3>🏃 Daily Exercise Plan</h3>
                                <ul>
                                  {plan.exercise.map((item, index) => (
                                    <li key={index}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <p className="plan-note">
                              These are general wellness suggestions, not a
                              medical prescription. Consult a qualified
                              healthcare professional for personal advice.
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Records;