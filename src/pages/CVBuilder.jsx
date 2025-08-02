import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import CVFormNavigation from "../components/CVFormNavigation/CVFormNavigation";
import {
  PersonalDetailsForm,
  FlourishSiteAffiliationsForm,
  HospitalAffiliationsForm,
  ResearchAffiliationsForm,
  EducationForm,
  LicensesCertificationsForm,
} from "../components/CVForms";
import styles from "./CVBuilder.module.scss";
import { pageTransitions, staggerContainer, staggerItem, slideTransitions } from "../utils/animations";



export default function CVBuilder() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [steps, setSteps] = useState([
    { id: 1, title: "Personal Information", completed: false },
    { id: 2, title: "Flourish Site Affiliations", completed: false },
    { id: 3, title: "Hospital Affiliations", completed: false },
    { id: 4, title: "Research Affiliations", completed: false },
    { id: 5, title: "Education", completed: false },
    { id: 6, title: "Licenses & Certifications", completed: false },
    { id: 7, title: "Publications", completed: false },
    { id: 8, title: "Professional Experience", completed: false },
    { id: 9, title: "Professional Active Memberships", completed: false },
    { id: 10, title: "Psychometric Rating/ Scales Experience", completed: false },
  ]);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };
  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }
  const handleBack = () => {
    navigate("/create-cv");
  };

  const handleSaveDraft = () => {
    alert("Draft saved!");
  };

  const handlePreview = () => {
    alert("Preview CV");
  };

 const lookup = useMemo(
    () => ({
      1: PersonalDetailsForm,
      2: FlourishSiteAffiliationsForm,
      3: HospitalAffiliationsForm,
      4: ResearchAffiliationsForm,
      5: EducationForm,
      6: LicensesCertificationsForm,
      7: PersonalDetailsForm,
      8: PersonalDetailsForm,
      9: PersonalDetailsForm,
      10: PersonalDetailsForm,
      // // default
      // 7: PublicationsForm,
      // 8: ProfessionalExperienceForm,
      // 9: ProfessionalActiveMembershipsForm,
      // 10: PsychometricRatingScalesExperienceForm,
    }),
    []
  );
  const DynamicScreen = useMemo(() => {
    return lookup[currentStep];
  }, [currentStep, lookup]);

  return (
    <div className={styles.cvBuilderPage}>
      <Header />
      
      <div className={styles.container}>
        <div className={styles.header}>
          <button className={styles.backBtn} onClick={handleBack}>
            ← CV Creation
          </button>
          <div className={styles.actions}>
            <button className={styles.saveDraftBtn} onClick={handleSaveDraft}>
              Save Draft
            </button>
            <button className={styles.previewBtn} onClick={handlePreview}>
              Preview CV
            </button>
          </div>
        </div>

        <div className={styles.content}>
          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.progressCard}>
              <h3>Overall CV Completion</h3>
              <div className={styles.progressBar}>
                <div className={styles.progress} style={{ width: `${(currentStep / steps.length) * 100}%` }}></div>
              </div>
              <span className={styles.progressText}>{`${Math.round((currentStep / steps.length) * 100)}%`}</span>
            </div>

            <div className={styles.stepsContainer}>
              <div className={styles.stepsList}>
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={`${styles.stepItem} ${
                      step.id === currentStep ? styles.active : ""
                    } ${step.completed ? styles.completed : ""}`}
                    onClick={() => setCurrentStep(step.id)}
                  >
                    <div className={styles.stepNumber}>
                      {step.completed ? "✓" : (step.id < 10 ? `0${step.id}` : step.id)}
                    </div>
                    <span className={styles.stepTitle}>{step.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className={styles.mainContent}>
            <div className={"p-4"}>
              <DynamicScreen />
            </div>
            <CVFormNavigation
              currentStep={currentStep}
              totalSteps={steps.length}
              onNext={handleNext}
              onPrev={handlePrevious}
              onSkip={() => setCurrentStep(currentStep + 1)}
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === steps.length}
              showSkip={currentStep < steps.length}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
