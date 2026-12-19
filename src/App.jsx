
import React, { useState } from "react";
import "./App.css";

// PLAN DATA
const plans = [
  { name: "Arcade", monthly: 9, yearly: 90, icon: "🎮" },
  { name: "Advance", monthly: 12, yearly: 120, icon: "🎮" },
  { name: "Pro", monthly: 15, yearly: 150, icon: "🎯" },
];

// ADD-ON DATA
const addonsList = [
  {
    id: "online",
    name: "Online Services",
    description: "Access to multiplayer games",
    monthly: 1,
    yearly: 10,
  },
  {
    id: "storage",
    name: "Larger Storage",
    description: "Extra 1TB of cloud save",
    monthly: 2,
    yearly: 20,
  },
  {
    id: "profile",
    name: "Customizable Profile",
    description: "Custom theme on your profile",
    monthly: 2,
    yearly: 20,
  },
];

// SIDEBAR

function Sidebar({ currentStep }) {
  const steps = [
    "YOUR INFO",
    "SELECT PLAN",
    "ADD-ONS",
    "SUMMARY",
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-steps">
        {steps.map((step, index) => {
          const number = index + 1;

          return (
            <div className="sidebar-item" key={number}>
              <div
                className={`step-number ${currentStep === number ? "active" : ""
                  }`}
              >
                {number}
              </div>

              <div className="step-label">
                <span>{`Step ${number}`}</span>
                <strong>{step}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}


// STEP 1: PERSONAL INFORMATION
function PersonalInfo({ formData, setFormData, onNext }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form
      id="personal-info-form"
      onSubmit={(e) => {
        e.preventDefault();

        if (e.currentTarget.reportValidity()) {
          onNext();
        }
      }}
    >
      <h1>Personal info</h1>
      <p>Please provide your name, email address, and phone number.</p>

      <div className="form-group">
        <label htmlFor="userName">Name</label>
        <input
          id="userName"
          name="userName"
          type="text"
          placeholder="e.g. Stephen King"
          value={formData.userName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="e.g. stephenking@lorem.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="e.g. +1 234 567 890"
          value={formData.phone}
          onChange={handleChange}
          pattern="^\+?[0-9\s()-]{7,20}$"
          required
        />
      </div>

      <button id="next-button" type="submit">
        Next Step
      </button>
    </form>
  );
}

// STEP 2: SELECT PLAN
function SelectPlan({
  formData,
  updateField,
  errors,
  onNext,
  onBack,
}) {
  return (
    <>
      <div className="form-heading">
        <h1>Select your plan</h1>
        <p>
          You have the option of monthly or yearly billing.
        </p>
      </div>

      <div className="plans-container">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`plan_card ${formData.selectedPlan === plan.name
              ? "selected"
              : ""
              }`}
            onClick={() =>
              updateField("selectedPlan", plan.name)
            }
            role="button"
            tabIndex={0}
            aria-pressed={formData.selectedPlan === plan.name}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                updateField("selectedPlan", plan.name);
              }
            }}
          >
            <div className="plan-icon">{plan.icon}</div>

            <div className="plan-info">
              <h3>{plan.name}</h3>
              <p>
                ${formData.yearly ? plan.yearly : plan.monthly}/
                {formData.yearly ? "yr" : "mo"}
              </p>

              {formData.yearly && (
                <small>2 months free</small>
              )}
            </div>
          </div>
        ))}
      </div>

      {errors.selectedPlan && (
        <p className="error plan-error">
          {errors.selectedPlan}
        </p>
      )}

      <div className="billing-toggle">
        <span
          className={!formData.yearly ? "billing-active" : ""}
        >
          Monthly
        </span>

        <label className="switch">
          <input
            type="checkbox"
            checked={formData.yearly}
            onChange={(e) =>
              updateField("yearly", e.target.checked)
            }
          />
          <span className="slider"></span>
        </label>

        <span
          className={formData.yearly ? "billing-active" : ""}
        >
          Yearly
        </span>
      </div>

      <div className="form-actions">
        <button className="back-button" onClick={onBack}>
          Go Back
        </button>

        <button id="next-button" onClick={onNext}>
          Next Step
        </button>
      </div>
    </>
  );
}

// STEP 3: ADD-ONS
function AddOns({
  formData,
  updateField,
  onNext,
  onBack,
}) {
  const toggleAddon = (addonId) => {
    const exists = formData.addons.includes(addonId);

    const updated = exists
      ? formData.addons.filter((id) => id !== addonId)
      : [...formData.addons, addonId];

    updateField("addons", updated);
  };

  return (
    <>
      <div className="form-heading">
        <h1>Pick add-ons</h1>
        <p>
          Add-ons help enhance your gaming experience.
        </p>
      </div>

      <div className="addons-container">
        {addonsList.map((addon) => {
          const selected = formData.addons.includes(addon.id);

          const price = formData.yearly
            ? addon.yearly
            : addon.monthly;

          return (
            <div
              key={addon.id}
              className={`addon_card ${selected ? "selected" : ""
                }`}
              onClick={() => toggleAddon(addon.id)}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={() => toggleAddon(addon.id)}
                onClick={(e) => e.stopPropagation()}
                aria-label={addon.name}
              />

              <div className="addon-info">
                <h3>{addon.name}</h3>
                <p>{addon.description}</p>
              </div>

              <span className="addon-price">
                +${price}/{formData.yearly ? "yr" : "mo"}
              </span>
            </div>
          );
        })}
      </div>

      <div className="form-actions">
        <button className="back-button" onClick={onBack}>
          Go Back
        </button>

        <button id="next-button" onClick={onNext}>
          Next Step
        </button>
      </div>
    </>
  );
}

// STEP 4: SUMMARY
function Summary({
  formData,
  onBack,
  onConfirm,
  onChangePlan,
}) {
  const selectedPlan = plans.find(
    (plan) => plan.name === formData.selectedPlan
  );

  const planPrice = selectedPlan
    ? formData.yearly
      ? selectedPlan.yearly
      : selectedPlan.monthly
    : 0;

  const selectedAddons = addonsList.filter((addon) =>
    formData.addons.includes(addon.id)
  );

  const addonTotal = selectedAddons.reduce(
    (total, addon) =>
      total +
      (formData.yearly ? addon.yearly : addon.monthly),
    0
  );

  const total = planPrice + addonTotal;
  const period = formData.yearly ? "yr" : "mo";

  return (
    <>
      <div className="form-heading">
        <h1>Finishing up</h1>
        <p>
          Double-check everything looks OK before confirming.
        </p>
      </div>

      <div className="summary-container">
        <div className="summary-plan">
          <div>
            <h3>
              {formData.selectedPlan} (
              {formData.yearly ? "Yearly" : "Monthly"})
            </h3>

            <button
              className="change-button"
              onClick={onChangePlan}
            >
              Change
            </button>
          </div>

          <strong>
            ${planPrice}/{period}
          </strong>
        </div>

        {selectedAddons.length > 0 && (
          <div className="summary-addons">
            {selectedAddons.map((addon) => {
              const price = formData.yearly
                ? addon.yearly
                : addon.monthly;

              return (
                <div className="summary-addon" key={addon.id}>
                  <span>{addon.name}</span>
                  <strong>
                    +${price}/{period}
                  </strong>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="total-container">
        <span>
          Total (per {formData.yearly ? "year" : "month"})
        </span>

        <strong>
          +${total}/{period}
        </strong>
      </div>

      <div className="form-actions">
        <button className="back-button" onClick={onBack}>
          Go Back
        </button>

        <button
          className="confirm-button"
          onClick={onConfirm}
        >
          Confirm
        </button>
      </div>
    </>
  );
}

// THANK YOU SCREEN
function ThankYou() {
  return (
    <div className="thank-you">
      <div className="thank-icon">✓</div>

      <h1>Thank You!</h1>

      <p>
        Thanks for confirming your subscription! We hope
        you have fun using our platform. If you ever need
        support, please feel free to email us.
      </p>
    </div>
  );
}

// MAIN APP
function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    selectedPlan: "",
    addons: [],
    yearly: false,
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };


  const validateStep = () => {
    const newErrors = {};

    if (currentStep === 1) {
      if (!formData.userName.trim()) {
        newErrors.userName = "Enter your name";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Enter email";
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
      ) {
        newErrors.email = "Enter a valid email address";
      }

      if (!formData.phone.trim()) {
        newErrors.phone = "Enter your mobile number";
      }
    }

    if (currentStep === 2 && !formData.selectedPlan) {
      newErrors.selectedPlan = "Please select a plan";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    const isValid = validateStep();

    if (!isValid) {
      return;
    }

    setCurrentStep((prev) => Math.min(prev + 1, 5));
  };


  const goBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="app-wrapper">
      <div className="main-card">
        {currentStep !== 5 && (
          <Sidebar currentStep={currentStep} />
        )}

        <main
          className={`form-content ${currentStep === 5 ? "thank-content" : ""
            }`}
        >
          {currentStep === 1 && (
            <PersonalInfo
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              onNext={goNext}
            />
          )}

          {currentStep === 2 && (
            <SelectPlan
              formData={formData}
              updateField={updateField}
              errors={errors}
              onNext={goNext}
              onBack={goBack}
            />
          )}

          {currentStep === 3 && (
            <AddOns
              formData={formData}
              updateField={updateField}
              onNext={goNext}
              onBack={goBack}
            />
          )}

          {currentStep === 4 && (
            <Summary
              formData={formData}
              onBack={goBack}
              onConfirm={() => setCurrentStep(5)}
              onChangePlan={() => setCurrentStep(2)}
            />
          )}

          {currentStep === 5 && <ThankYou />}
        </main>
      </div>
    </div>
  );
}

export default App;
