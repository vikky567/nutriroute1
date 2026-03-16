import React from "react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Free",
    planType: "FREE",
    price: "$0",
    period: "/month",
    description: "Start your healthy journey",
    features: [
      "BMI Calculation ✔",
      "AI Diet Suggestions (Basic)",
      "Nutrition Tracking (Limited)"
    ],
    button: "Current Plan"
  },
  {
    name: "Pro",
    planType: "PRO",
    price: "$15",
    period: "/month",
    description: "Improve your nutrition with AI guidance",
    features: [
      "BMI Calculation ✔",
      "AI Diet Suggestions (Personalized)",
      "Nutrition Tracking (Unlimited)",
      "Progress Analytics ✔",
      "Coach Access – 30 min (alternate days)"
    ],
    button: "Upgrade to Pro",
    popular: true
  },
  {
    name: "Premium",
    planType: "PREMIUM",
    price: "$30",
    period: "/month",
    description: "Full health optimization experience",
    features: [
      "BMI Calculation ✔",
      "AI Diet Suggestions (Advanced)",
      "Nutrition Tracking (Unlimited)",
      "Progress Analytics ✔",
      "Coach Access – 1 hour daily",
      "24/7 Support ✔"
    ],
    button: "Upgrade to Premium"
  }
];

export default function Subscription() {

  const navigate = useNavigate();

  const selectPlan = (plan) => {
    localStorage.setItem("userPlan", plan);
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Upgrade your plan</h1>

      <div style={styles.cards}>
        {plans.map((plan, index) => (
          <div key={index} style={styles.card}>

            {plan.popular && (
              <span style={styles.popular}>POPULAR</span>
            )}

            <h2>{plan.name}</h2>

            <div style={styles.price}>
              {plan.price}
              <span style={styles.period}>{plan.period}</span>
            </div>

            <p style={styles.description}>{plan.description}</p>

            <button
              style={styles.button}
              onClick={() => selectPlan(plan.planType)}
            >
              {plan.button}
            </button>

            <ul style={styles.features}>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#0f1115",
    minHeight: "100vh",
    color: "white",
    textAlign: "center",
    padding: "50px"
  },
  title: {
    marginBottom: "40px"
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },
  card: {
    background: "#1a1d23",
    padding: "30px",
    borderRadius: "12px",
    width: "300px",
    textAlign: "left",
    position: "relative"
  },
  price: {
    fontSize: "32px",
    fontWeight: "bold",
    margin: "10px 0"
  },
  period: {
    fontSize: "14px",
    color: "#aaa"
  },
  description: {
    marginBottom: "15px",
    color: "#ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer",
    marginBottom: "15px"
  },
  features: {
    listStyle: "none",
    padding: 0,
    lineHeight: "1.8"
  },
  popular: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "#ff9800",
    padding: "4px 8px",
    fontSize: "12px",
    borderRadius: "6px"
  }
};