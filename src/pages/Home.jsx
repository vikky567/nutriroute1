import React from 'react';
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../cssjs/Home.css";


const Home = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <div className="home-page">
      {/* --- HERO SECTION --- */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-3 fw-bold text-dark">
                Eat Smart with <span className="text-success">NutriRoute</span>
              </h1>
              <p className="lead text-muted mb-4">
                We don't just deliver food. We use AI to find the perfect 
                meal for your age, job, and health goals.
              </p>
              <div className="d-flex gap-3">
                <button className="btn btn-success btn-lg rounded-pill px-4 shadow" onClick={handleLogin}>Get Started</button>
                <button className="btn btn-outline-secondary btn-lg rounded-pill px-4">See Menu</button>
              </div>
            </div>
            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              {/* Image representing the healthy food delivery */}
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" 
                alt="Healthy Meal" 
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: '450px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS (The "Intelligence" Part) --- */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">How It Works</h2>
          <div className="row">
            {/* Step 1 */}
           <div className="col-md-4 mb-4">
  <div className="p-4 border-0 shadow-sm card h-100 rounded-4 feature-card">
    <i className="bi bi-person-check text-success fs-1 mb-3"></i>
    <h5 className="fw-bold">Tell us your Role</h5>
    <p >
      Are you a student or a worker? We tailor meals to your daily energy needs.
    </p>
  </div>
</div>

{/* Step 2 */}
<div className="col-md-4 mb-4">
  <div className="p-4 border-0 shadow-sm card h-100 rounded-4 feature-card">
    <i className="bi bi-cpu fs-1 mb-3"></i>
    <h5 className="fw-bold">AI Recommendation</h5>
    <p>
      Our brainy system picks the best Protein and Carbs for your body type.
    </p>
  </div>
</div>

{/* Step 3 */}
<div className="col-md-4 mb-4">
  <div className="p-4 border-0 shadow-sm card h-100 rounded-4 feature-card">
    <i className="bi bi-truck text-success fs-1 mb-3"></i>
    <h5 className="fw-bold">Fast Delivery</h5>
    <p >
      Fresh, healthy food delivered to your door based on your diet plan.
    </p>
  </div>
</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;