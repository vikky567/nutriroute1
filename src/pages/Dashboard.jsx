import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState, useEffect } from "react";
import CalorieCard from "../components/CalorieCard";
import MetricsCard from "../components/MetricsCard";
import MealList from "../components/MealList";
const Dashboard = () => {
  // const location = useLocation();
  //   const username = location.state?.username;
  // =========================
  // USER DATA (Simulated DB)
  // =========================
  const [meals, setMeals] = useState([
    { id: 1, name: "Oatmeal & Berries", calories: 350, protein: 10, time: "08:30 AM" },
    { id: 2, name: "Paneer Salad", calories: 450, protein: 25, time: "01:15 PM" },
  ])

  // =========================
  // USER DATA (Simulated DB)
  // =========================

  const initialUser = {
    name: "Vivek",
    age: 22,
    weight: 73,
    height: 165,
    goalType: "Muscle Gain",
    dailyGoal: 2200,
    consumed: 1540,
    protein: 80,
    carbs: 150,
    fats: 45
  };

  const [water, setWater] = useState(0);
  const [plan, setPlan] = useState("FREE");
  const [user, setUser] = useState(initialUser);



  // =========================
  // CALCULATIONS
  // =========================
  const remainingCalories = user.dailyGoal - user.consumed;
  const progress = Math.min((user.consumed / user.dailyGoal) * 100, 100);

  const progressColor =
    progress < 50
      ? "bg-warning"
      : progress < 90
        ? "bg-success"
        : "bg-danger";

  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);


  useEffect(() => {
    const savedPlan = localStorage.getItem("userPlan");
    if (savedPlan) {
      setPlan(savedPlan);
    }
  }, []);
  useEffect(() => {
    const savedWater = localStorage.getItem("water");
    if (savedWater) {
      setWater(parseInt(savedWater));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("water", water);
  }, [water]);


  const handleQuickAdd = () => {
    const newMeal = {
      id: Date.now(),
      name: "Healthy Snack",
      calories: 200,
      protein: 8,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMeals(prev => [...prev, newMeal]);
    setUser(prev => ({
      ...prev,
      consumed: prev.consumed + 200,
      protein: prev.protein + 8
    }));
  };


  return (
    <div className="container-fluid bg-light py-4" style={{ minHeight: "100vh" }}>
      <div className="container">

        {/* HEADER */}
        <div className="row mb-4">
          <div className="col-md-8">
            <h2 className="fw-bold">Hello, {user.name}</h2>

            <h6 className="text-muted">
              Current Plan: <span className="badge bg-primary">{plan}</span>
            </h6>

            <span className="badge bg-primary">
              Plan: {plan}
            </span>

            <p className="text-muted">
              Goal: <b>{user.goalType}</b> | BMI: <b>{bmi}</b>
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <button onClick={handleQuickAdd} className="btn btn-success shadow">
              + Quick Add Snack
            </button>
          </div>
        </div>

        <div className="row g-4">

          <CalorieCard
            user={user}
            progress={progress}
            progressColor={progressColor}
            remainingCalories={remainingCalories}
          />

          <MetricsCard
            user={user}
            plan={plan}
            water={water}
            setWater={setWater}
          />

          <MealList meals={meals} />

        </div>
      </div>
    </div>
  );
}

export default Dashboard;