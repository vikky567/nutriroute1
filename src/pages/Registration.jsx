import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import "../styles/registration.css"
import { api } from "../api";

const Register = ({ setIsLoggedIn }) => {

  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      gender: "male",
      goal: "maintenance",
    },
  });

  const password = watch("password");

  // Submit Handler
  const onSubmit = async (data) => {

    const payload = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      age: data.age,
      gender: data.gender,
      weightKg: parseFloat(data.weightKg),
      heightCm: parseFloat(data.heightCm),
      profession: data.profession,
      goal: data.goal
    };

   try {

  const response = await api.post("/users/register", payload);

  const user = response.data;

  localStorage.setItem("userProfile", JSON.stringify(user));
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("role", user.role);

  if (setIsLoggedIn) setIsLoggedIn(true);

  // navigate("/subscription");
  navigate("/login");

} catch (error) {

      console.error("API Error:", error.response?.data || error.message);

      alert(
        error?.response?.data?.message ||
        "Registration failed. Server error."
      );
    }
  };

  // Next Step
  const nextStep = async () => {

    let fieldsToValidate = [];

    if (step === 1)
      fieldsToValidate = ["fullName", "email", "password", "confirmPassword"];

    if (step === 2)
      fieldsToValidate = ["age", "weight", "height"];

    const isStepValid = await trigger(fieldsToValidate);

    if (isStepValid) setStep((prev) => prev + 1);
  };

  // Previous Step
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card p-4 shadow-lg border-0"
        style={{
          maxWidth: "500px",
          width: "100%",
          borderRadius: "15px",
        }}
      >

        <h2 className="text-center mb-4 text-success fw-bold">
          Join NutriRoute
        </h2>

        {/* Step Indicator */}

        <div className="d-flex justify-content-between mb-4">

          <span className={`badge rounded-pill ${step >= 1 ? "bg-success" : "bg-secondary"}`}>
            1. Account
          </span>

          <span className={`badge rounded-pill ${step >= 2 ? "bg-success" : "bg-secondary"}`}>
            2. Health
          </span>

          <span className={`badge rounded-pill ${step >= 3 ? "bg-success" : "bg-secondary"}`}>
            3. Lifestyle
          </span>

        </div>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Step 1 */}

          {step === 1 && (
            <>
              <h5 className="mb-3 text-secondary">Account Details</h5>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                  {...register("fullName", {
                    required: "Name is required",
                  })}
                />

                {errors.fullName && (
                  <div className="invalid-feedback">
                    {errors.fullName.message}
                  </div>
                )}
              </div>

              <div className="mb-3">

                <label className="form-label fw-semibold">
                  Email
                </label>

                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  {...register("email", {
                    required: "Email required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email",
                    },
                  })}
                />

                {errors.email && (
                  <div className="invalid-feedback">
                    {errors.email.message}
                  </div>
                )}

              </div>

              <div className="mb-3">

                <label className="form-label fw-semibold">
                  Password
                </label>

                <input
                  type="password"
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  {...register("password", {
                    required: "Password required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                />

                {errors.password && (
                  <div className="invalid-feedback">
                    {errors.password.message}
                  </div>
                )}

              </div>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Confirm Password
                </label>

                <input
                  type="password"
                  className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                  {...register("confirmPassword", {
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                />

                {errors.confirmPassword && (
                  <div className="invalid-feedback">
                    {errors.confirmPassword.message}
                  </div>
                )}

              </div>

              <button
                type="button"
                className="btn btn-success w-100 py-2"
                onClick={nextStep}
              >
                Next
              </button>
            </>
          )}

          {/* Step 2 */}

          {step === 2 && (
            <>
              <h5 className="mb-3 text-secondary">
                Health Metrics
              </h5>

              <div className="row mb-3">

                <div className="col">
                  <label className="form-label">Age</label>

                  <input
                    type="number"
                    className="form-control"
                    {...register("age", { required: true })}
                  />
                </div>

                <div className="col">
                  <label className="form-label">Gender</label>

                  <select
                    className="form-select"
                    {...register("gender")}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

              </div>

              <div className="row mb-3">

                <div className="col">

                  <label className="form-label">
                    Weight (kg)
                  </label>

                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    {...register("weightKg", { required: true })}
                  />

                </div>

                <div className="col">

                  <label className="form-label">
                    Height (cm)
                  </label>

                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    {...register("heightCm", { required: true })}
                  />

                </div>

              </div>

              <div className="d-flex gap-2">

                <button
                  type="button"
                  className="btn btn-outline-secondary w-50"
                  onClick={prevStep}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="btn btn-success w-50"
                  onClick={nextStep}
                >
                  Next
                </button>

              </div>
            </>
          )}

          {/* Step 3 */}

          {step === 3 && (
            <>
              <h5 className="mb-3 text-secondary">
                Lifestyle
              </h5>

              <div className="mb-3">

                <label className="form-label">
                  Profession
                </label>

                <select
                  className="form-select"
                  {...register("profession", { required: true })}
                >
                  <option value="student">Student</option>
                  <option value="working">Working Professional</option>
                </select>

              </div>

              <div className="mb-4">

                <label className="form-label">
                  Goal
                </label>

                <select
                  className="form-select"
                  {...register("goal")}
                >
                  <option value="fat_loss">Fat Loss</option>
                  <option value="maintenance">Maintenance</option>
                </select>

              </div>

              <div className="d-flex gap-2">

                <button
                  type="button"
                  className="btn btn-outline-secondary w-50"
                  onClick={prevStep}
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="btn btn-success w-50 fw-bold"
                >
                  Complete
                </button>

              </div>
            </>
          )}

        </form>
      </div>
    </div>
  );
};

export default Register;