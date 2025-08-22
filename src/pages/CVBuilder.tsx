import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { useUser } from "../contexts/UserContext";
import Header from "../components/Header";
import CVFormNavigation from "../components/CVFormNavigation/CVFormNavigation";
import { CVPreviewModal, DocumentViewer } from "../components/CVPreviewModal";
import { useApiClient } from "../hooks/useApiClient";
import {
  PersonalDetailsForm,
  FlourishSiteAffiliationsForm,
  HospitalAffiliationsForm,
  ResearchAffiliationsForm,
  EducationForm,
  LicensesCertificationsForm,
  PublicationsForm,
  ProfessionalExperienceForm,
  ProfessionalActiveMembershipsForm,
  PsychometricRatingScalesExperienceForm,
  ClinicalResearchTrialsForm,
  TrainingForm,
  AchievementsAwardsForm,
} from "../components/CVForms";
import styles from "./CVBuilder.module.scss";
import {
  pageTransitions,
  staggerContainer,
  staggerItem,
  scaleTransitions,
  buttonHover,
  cardHover,
} from "../utils/animations";
import { toast } from "react-toastify";

export default function CVBuilder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isDownload, setIsDownload] = useState(false);
  const [isNextClick, setIsNextClick] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  
  // Get API client
  const apiClient = useApiClient();
  
  // Get current user profile from Redux store
  const userProfile = useSelector((state: any) => state.authUser?.profile);
  
  // Get MSAL user as fallback
  const { user: msalUser } = useUser();
  
  // Get uploaded CV data from navigation state
  const uploadedCVData = location.state?.uploadedCVData;
  const fileName = location.state?.fileName;
  
  // Debug logging
  useEffect(() => {
    console.log("Location state:", location.state);
    console.log("Uploaded CV Data:", uploadedCVData?.["data"]);
    console.log("File name:", fileName);
  }, [location.state, uploadedCVData, fileName]);

  // Debug logging for user profile
  useEffect(() => {
    console.log("=== USER PROFILE DEBUG ===");
    console.log("userProfile:", userProfile);
    console.log("userProfile type:", typeof userProfile);
    console.log("userProfile keys:", userProfile ? Object.keys(userProfile) : "No profile");
    console.log("userProfile.email:", userProfile?.email);
    console.log("userProfile.Email:", userProfile?.Email);
    console.log("userProfile.username:", userProfile?.username);
    console.log("userProfile.Username:", userProfile?.Username);
    console.log("msalUser:", msalUser);
    console.log("msalUser.email:", msalUser?.email);
    console.log("=== END USER PROFILE DEBUG ===");
  }, [userProfile, msalUser]);
  
  // Show success message if CV was uploaded
  useEffect(() => {
    if (uploadedCVData && fileName) {
      toast.success(`CV "${fileName}" processed successfully! Forms have been pre-populated with extracted information.`);
    }
  }, [uploadedCVData, fileName]);

  // Initialize CV data with uploaded data or empty structure
  const [cvData, setCvData] = useState<Record<string, any>>(() => {
    if (uploadedCVData?.["data"]) {
      // Transform API response data to match form structure
      const apiData = uploadedCVData["data"];
      console.log("Initializing CV data from API:", apiData);
      
      // Parse degree titles and create credentials
      const degreeTitles = Array.isArray(apiData["Personal Information"]?.["Degree Title"]) 
        ? apiData["Personal Information"]["Degree Title"] 
        : (apiData["Personal Information"]?.["Degree Title"] || "").split(',').map((title: string) => title.trim()).filter((title: string) => title.length > 0);
      
      const credentials = degreeTitles.length > 0 ? degreeTitles.join(", ") : "";
      
      // Create Full Name from individual name fields
      const fullName = [
        apiData["Personal Information"]?.["First Name"] || "",
        apiData["Personal Information"]?.["Middle Name"] || "",
        apiData["Personal Information"]?.["Last Name"] || ""
      ].filter(name => name.trim()).join(" ");
      
      return {
        "Personal Information": {
          "First Name": apiData["Personal Information"]?.["First Name"] || "",
          "Middle Name": apiData["Personal Information"]?.["Middle Name"] || "",
          "Last Name": apiData["Personal Information"]?.["Last Name"] || "",
          "Degree Title": degreeTitles,
          "Credentials": credentials,
          "Full Name": fullName,
          "Certifications": apiData["Personal Information"]?.["Certifications"] || "",
          "Business Number": apiData["Personal Information"]?.["Business Number"] || "",
          "Business Email Address": apiData["Personal Information"]?.["Business Email Address"] || "",
        },
        "Flourish Site Affiliations": apiData["Flourish Site Affiliations"] || [],
        "Hospital Affiliations": apiData["Hospital Affiliations"] || [],
        "Research Affiliations": apiData["Research Affiliations"] || [],
        "Education": apiData["Education"] || [],
        "Licenses & Certifications": {
          licenses: apiData["License"] || [],
          certifications: apiData["Certifications"] || [],
        },
        "Publications": apiData["Publications"] || [],
        "Professional Experience": apiData["Professional Experience"] || [],
        "Professional Active Memberships": apiData["Professional Active Memberships"] || [],
        "Psychometric Rating/Scales Experiences": apiData["Psychometric Rating/Scales Experiences"] || [],
        "Clinical Research Trials Conducted": apiData["Clinical Research Trials Conducted"] || [],
        "Training": apiData["Training"] || [],
        "Achievements or Awards": apiData["Achievements or Awards"] || [],
        "Languages": apiData["Languages"] || [],
      };
    } else {
      // Return empty structure if no uploaded data
      return {
        "Personal Information": {
          "First Name": "",
          "Middle Name": "",
          "Last Name": "",
          "Degree Title": [],
          "Credentials": "",
          "Full Name": "",
          "Certifications": "",
          "Business Number": "",
          "Business Email Address": "",
        },
        "Flourish Site Affiliations": [],
        "Hospital Affiliations": [],
        "Research Affiliations": [],
        "Education": [],
        "Licenses & Certifications": {
          licenses: [],
          certifications: [],
        },
        "Publications": [],
        "Professional Experience": [],
        "Professional Active Memberships": [],
        "Psychometric Rating/Scales Experiences": [],
        "Clinical Research Trials Conducted": [],
        "Training": [],
        "Achievements or Awards": [],
        "Languages": [],
      };
    }
  });

  // Update CV data when uploaded data changes (for cases where data arrives after mount)
  useEffect(() => { 
    if (uploadedCVData?.["data"]) {
      const apiData = uploadedCVData["data"];
      console.log("Updating CV data from API:", apiData);
      
      // Parse degree titles and create credentials
      const degreeTitles = Array.isArray(apiData["Personal Information"]?.["Degree Title"]) 
        ? apiData["Personal Information"]["Degree Title"] 
        : (apiData["Personal Information"]?.["Degree Title"] || "").split(',').map((title: string) => title.trim()).filter((title: string) => title.length > 0);
      
      const credentials = degreeTitles.length > 0 ? degreeTitles.join(", ") : "";
      
      // Create Full Name from individual name fields
      const fullName = [
        apiData["Personal Information"]?.["First Name"] || "",
        apiData["Personal Information"]?.["Middle Name"] || "",
        apiData["Personal Information"]?.["Last Name"] || ""
      ].filter(name => name.trim()).join(" ");
      
      setCvData({
        "Personal Information": {
          "First Name": apiData["Personal Information"]?.["First Name"] || "",
          "Middle Name": apiData["Personal Information"]?.["Middle Name"] || "",
          "Last Name": apiData["Personal Information"]?.["Last Name"] || "",
          "Degree Title": degreeTitles,
          "Credentials": credentials,
          "Full Name": fullName,
          "Certifications": apiData["Personal Information"]?.["Certifications"] || "",
          "Business Number": apiData["Personal Information"]?.["Business Number"] || "",
          "Business Email Address": apiData["Personal Information"]?.["Business Email Address"] || "",
        },
        "Flourish Site Affiliations": apiData["Flourish Site Affiliations"] || [],
        "Hospital Affiliations": apiData["Hospital Affiliations"] || [],
        "Research Affiliations": apiData["Research Affiliations"] || [],
        "Education": apiData["Education"] || [],
        "Licenses & Certifications": {
          licenses: apiData["License"] || [],
          certifications: apiData["Certifications"] || [],
        },
        "Publications": apiData["Publications"] || [],
        "Professional Experience": apiData["Professional Experience"] || [],
        "Professional Active Memberships": apiData["Professional Active Memberships"] || [],
        "Psychometric Rating/Scales Experiences": apiData["Psychometric Rating/Scales Experiences"] || [],
        "Clinical Research Trials Conducted": apiData["Clinical Research Trials Conducted"] || [],
        "Training": apiData["Training"] || [],
        "Achievements or Awards": apiData["Achievements or Awards"] || [],
        "Languages": apiData["Languages"] || [],
      });
    }
  }, [uploadedCVData]);

  // Check if data is ready (either from navigation state or already initialized)
  const isDataReady = uploadedCVData?.["data"] || Object.keys(cvData).length > 0;

  // Debug logging for data readiness
  useEffect(() => {
    console.log("CVBuilder - isDataReady:", isDataReady);
    console.log("CVBuilder - cvData keys:", Object.keys(cvData));
    console.log("CVBuilder - uploadedCVData keys:", uploadedCVData ? Object.keys(uploadedCVData) : "No uploadedCVData");
  }, [isDataReady, cvData, uploadedCVData]);
  
  const [steps, setSteps] = useState([
    {
      id: 1,
      title: "Personal Information",
      completed: false,
      keyName: "Personal Information",
    },
    {
      id: 2,
      title: "Flourish Site Affiliations",
      completed: false,
      keyName: "Flourish Site Affiliations",
    },
    {
      id: 3,
      title: "Hospital Affiliations",
      completed: false,
      keyName: "Hospital Affiliations",
    },
    {
      id: 4,
      title: "Research Affiliations",
      completed: false,
      keyName: "Research Affiliations",
    },
    { id: 5, title: "Education", completed: false, keyName: "Education" },
    {
      id: 6,
      title: "Licenses & Certifications",
      completed: false,
      keyName: "Licenses & Certifications",
    },
    { id: 7, title: "Publications", completed: false, keyName: "Publications" },
    {
      id: 8,
      title: "Professional Experience",
      completed: false,
      keyName: "Professional Experience",
    },
    {
      id: 9,
      title: "Professional Active Memberships",
      completed: false,
      keyName: "Professional Active Memberships",
    },
    {
      id: 10,
      title: "Psychometric Rating/ Scales Experience",
      completed: false,
      keyName: "Psychometric Rating/Scales Experiences",
    },
    {
      id: 11,
      title: "Clinical Research Trials Conducted",
      completed: false,
      keyName: "Clinical Research Trials Conducted",
    },
    {
      id: 12,
      title: "Training",
      completed: false,
      keyName: "Training",
    },
    {
      id: 13,
      title: "Achievements or Awards",
      completed: true,
      keyName: "Achievements or Awards",
    }
  ]);

  // Custom animation variants
  const stepTransition = {
    initial: { opacity: 0, x: 50, scale: 0.9 },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
      },
    },
    exit: {
      opacity: 0,
      x: -50,
      scale: 0.9,
      transition: {
        duration: 0.3,
        ease: "easeOut" as const,
      },
    },
  };

  // Check for section query parameter and navigate to that step
  useEffect(() => {
    const sectionParam = searchParams.get('section');
    if (sectionParam) {
      const matchingStep = steps.find(step => 
        step.title.toLowerCase().replace(/[^a-z0-9]/g, '') === 
        sectionParam.toLowerCase().replace(/[^a-z0-9]/g, '')
      );
      
      if (matchingStep) {
        console.log('Matching step found:', matchingStep);
        setCurrentStep(matchingStep.id);
        setIsPreviewModalOpen(false); // Don't keep modal open, just navigate to step
        
        setTimeout(() => {
          const stepElement = document.getElementById(`cv-step-${matchingStep.id}`);
          if (stepElement) {
            stepElement.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);
      } else {
        console.log('No matching step found for section:', sectionParam);
        console.log('Available steps:', steps.map(step => step.title));
      }

      // Remove section query parameter from URL after processing
      const currentParams = new URLSearchParams(searchParams);
      if (currentParams.has('section')) {
        currentParams.delete('section');
        navigate({ search: currentParams.toString() }, { replace: true });
      }
    }
  }, [searchParams, steps, navigate]);

  const handleNext = (data: any, keyName: string, isDraftSave: boolean = false) => {
    if (keyName) {
      // Debug logging for Personal Information
      if (keyName === "Personal Information") {
        console.log("=== PERSONAL INFORMATION FORM SUBMISSION ===");
        console.log("Raw form data:", data);
        console.log("Data keys:", Object.keys(data));
        console.log("First Name:", data["First Name"]);
        console.log("Middle Name:", data["Middle Name"]);
        console.log("Last Name:", data["Last Name"]);
        console.log("Degree Title:", data["Degree Title"]);
        console.log("Certifications:", data["Certifications"]);
        console.log("Business Number:", data["Business Number"]);
        console.log("Business Email Address:", data["Business Email Address"]);
        console.log("Languages:", data["languages"]);
      }
      
      // Transform the data if it's Personal Information to add computed fields
      let transformedData = data;
      if (keyName === "Personal Information") {
        // Convert Degree Title array to Credentials string
        const degreeTitles = data["Degree Title"] || [];
        const credentials = degreeTitles.length > 0 ? degreeTitles.join(", ") : "";
        
        // Create Full Name from individual name fields
        const fullName = [
          data["First Name"] || "",
          data["Middle Name"] || "",
          data["Last Name"] || ""
        ].filter(name => name.trim()).join(" ");
        
        transformedData = {
          ...data,
          "Credentials": credentials,
          "Full Name": fullName
        };
        
        console.log("Transformed data:", transformedData);
      }
      
      setCvData((prev) => {
        const newCvData = {
        ...prev,
        [keyName]: transformedData,
        };
        
        // Debug logging for all form submissions
        console.log(`=== FORM SUBMISSION: ${keyName} ===`);
        console.log("Previous cvData:", prev);
        console.log("New section data:", transformedData);
        console.log("Updated cvData:", newCvData);
        
        // If this is a draft save, log the data immediately after state update
        if (isDraftSave) {
          // Use setTimeout to ensure state update completes
          setTimeout(() => {
            console.log("=== SAVE DRAFT - ENTIRE CV DATA ===");
            console.log("CV Data Object:", newCvData);
            console.log("CV Data Keys:", Object.keys(newCvData));
            
            // Log each section individually for better readability
            Object.entries(newCvData).forEach(([sectionName, sectionData]) => {
              console.log(`--- ${sectionName} ---`);
              console.log(sectionData);
            });
            
            console.log("=== END CV DATA ===");
            
            // Add subtle animation feedback
            alert("Draft saved! Check console for CV data.");
          }, 0);
        }
        
        return newCvData;
      });
      
      const index = steps.findIndex((step) => step.keyName === keyName);
      if (index !== -1) {
        setSteps((prev) =>
          prev.map((step, i) =>
            i === index ? { ...step, completed: true } : step
          )
        );
      }
    }
    
    // Only navigate to next step if not saving draft
    if (!isDraftSave && currentStep < steps.length) {
      // Mark current step as completed with animation
      // setSteps(prev => prev.map(step =>
      //   step.id === currentStep ? { ...step, completed: true } : step
      // ));
      setCurrentStep(currentStep + 1);
      const stepElement = document.getElementById(`cv-step-${currentStep + 1}`);
      if (stepElement) {
        stepElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      const stepElement = document.getElementById(`cv-step-${currentStep + 1}`);
      if (stepElement) {
        stepElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handleBack = () => {
    navigate("/create-cv");
  };

    const handleSaveDraft = async () => {
    try {
      // Console log the formatted CV data as JSON
      console.log("=== SAVE DRAFT - FORMATTED CV DATA AS JSON ===");
      console.log(JSON.stringify(cvData, null, 2));
      console.log("=== END FORMATTED CV DATA JSON ===");
      
      // Call the service method to save CV draft
      const result = await apiClient.Common.saveCVDraft({
        updated_by: userProfile?.username || userProfile?.Username || userProfile?.name || userProfile?.Name || msalUser?.name || userProfile?.email || userProfile?.Email || msalUser?.email || "unknown_user",
        updated_date: new Date().toISOString().replace('T', ' ').replace(/\.\d+Z$/, ''),
        content: cvData
      });
      
      console.log('CV draft saved successfully:', result);
      alert("Draft saved successfully to database!");
    } catch (error) {
      console.error('Error saving CV draft:', error);
      alert("Error saving draft. Please check console for details.");
    }
  };

  const handleComplete = async (cvData: Record<string, any>) => {
    try {
      // Console log the formatted CV data as JSON
      console.log("=== CV COMPLETION - FORMATTED CV DATA AS JSON ===");
      console.log(JSON.stringify(cvData, null, 2));
      console.log("=== END FORMATTED CV DATA JSON ===");
      
      // Call the service method to save completed CV
      const result = await apiClient.Common.saveCVComplete({
        updated_by: userProfile?.username || userProfile?.Username || userProfile?.name || userProfile?.Name || msalUser?.name || userProfile?.email || userProfile?.Email || msalUser?.email || "unknown_user",
        updated_date: new Date().toISOString().replace('T', ' ').replace(/\.\d+Z$/, ''),
        content: cvData
      });
      
      console.log('Completed CV saved successfully:', result);
      alert("CV completed and saved successfully to database!");
    } catch (error) {
      console.error('Error saving completed CV:', error);
      alert("Error saving completed CV. Please check console for details.");
    }
  };

  const handlePreview = () => {
    setIsPreviewModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsPreviewModalOpen(false);
    // Clear the section query parameter when closing modal
    const currentParams = new URLSearchParams(searchParams);
    if (currentParams.has('section')) {
      currentParams.delete('section');
      navigate({ search: currentParams.toString() }, { replace: true });
    }
  };

  const handleDownload = () => {
    setIsDownload(true);
  };

  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId);
  };

  // Calculate completion percentage including completed steps
  const completedSteps = steps.filter((step) => step.completed).length;
  console.log("Completed Steps:", completedSteps, currentStep > completedSteps ? 1 : 0, steps.length);
  const progressPercentage = Math.round(
    ((completedSteps) / steps.length) *
      100
  );

  const lookup = useMemo(
    () => ({
      1: PersonalDetailsForm,
      2: FlourishSiteAffiliationsForm,
      3: HospitalAffiliationsForm,
      4: ResearchAffiliationsForm,
      5: EducationForm,
      6: LicensesCertificationsForm,
      7: PublicationsForm,
      8: ProfessionalExperienceForm,
      9: ProfessionalActiveMembershipsForm,
      10: PsychometricRatingScalesExperienceForm,
      11: ClinicalResearchTrialsForm,
      12: TrainingForm,
      13: AchievementsAwardsForm,
    }),
    []
  );
  const DynamicScreen = useMemo(() => {
    return lookup[currentStep as keyof typeof lookup];
  }, [currentStep, lookup]);
  console.log("CV Data:", cvData);
  return (
    <motion.div className={styles.cvBuilderPage} {...pageTransitions}>
      <Header />

      <motion.div
        className={styles.container}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <motion.button
            className={styles.backBtn}
            onClick={handleBack}
            {...buttonHover}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              width="13"
              height="14"
              viewBox="0 0 13 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.19512 7.79102L7.62845 12.2243L6.50033 13.3327L0.166992 6.99935L6.50033 0.666016L7.62845 1.77435L3.19512 6.20768H12.8337V7.79102H3.19512Z"
                fill="#1E2331"
              />
            </svg>{" "}
            CV Creation
          </motion.button>
          <motion.div
            className={styles.actions}
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.button
              className={styles.saveDraftBtn}
              onClick={handleSaveDraft}
              variants={staggerItem}
              {...buttonHover}
              whileTap={{ scale: 0.95 }}
            >
              Save Draft
            </motion.button>
            <motion.button
              className={styles.previewBtn}
              onClick={handlePreview}
              variants={staggerItem}
              {...buttonHover}
              whileTap={{ scale: 0.95 }}
            >
              Preview CV
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {/* Sidebar */}
          <motion.div
            className={styles.sidebar}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <motion.div
              className={styles.progressCard}
              {...scaleTransitions}
              transition={{ duration: 0.3, delay: 0.5 }}
              {...cardHover}
            >
              <h3>Overall CV Completion</h3>
              <div className={styles.progressBar}>
                <motion.div
                  className={styles.progress}
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
              <motion.span
                className={styles.progressText}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.8 }}
                key={progressPercentage}
              >
                {`${progressPercentage}%`}
              </motion.span>
            </motion.div>

            <motion.div
              className={styles.stepsContainer}
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <div className={styles.stepsList}>
                {steps.map((step, index) => (
                  <motion.div
                    key={step.id}
                    id={`cv-step-${step.id}`}
                    className={`${styles.stepItem} ${
                      step.id === currentStep ? styles.active : ""
                    } ${step.completed ? styles.completed : ""}`}
                    onClick={() => handleStepClick(step.id)}
                    variants={staggerItem}
                    custom={index}
                    whileHover={{
                      x: 5,
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.98 }}
                    animate={{
                      color:
                        step.id === currentStep
                          ? "var(--primary-color, #007bff)"
                          : "transparent",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      className={styles.stepNumber}
                      animate={{
                        scale: step.id === currentStep ? 1.1 : 1,
                        rotate: step.completed ? [0, 360] : 0,
                      }}
                      transition={{
                        duration: step.completed ? 0.5 : 0.3,
                        ease: "easeInOut",
                      }}
                    >
                      {step.completed ? (
                        <svg
                          width="25"
                          height="24"
                          viewBox="0 0 25 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.57825 15.642L19.2202 6L20.5005 7.28025L9.57825 18.2025L4.5 13.1257L5.78025 11.8455L9.57825 15.642Z"
                            fill="white"
                          />
                        </svg>
                      ) : step.id < 10 ? (
                        `0${step.id}`
                      ) : (
                        step.id
                      )}
                    </motion.div>
                    <motion.span
                      className={styles.stepTitle}
                      animate={{
                        color:
                          step.id === currentStep
                            ? "var(--white, #ffffff)"
                            : "var(--dark, #333333)",
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {step.title}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Main Form */}
          <motion.div
            id="cv-form-content"
            className={styles.mainContent}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                className="p-4"
                variants={stepTransition}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {!isDataReady ? (
                  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
                    <div className="text-center">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mt-3 text-muted">Initializing CV data...</p>
                    </div>
                  </div>
                ) : (
                  <DynamicScreen
                    isNextClick={isNextClick}
                    setIsNextClick={setIsNextClick}
                    onSubmit={handleNext}
                    defaultValues={(data: string) =>{
                      if(data === "Personal Information"){
                        return {
                          ...cvData["Personal Information"],
                          languages: cvData["Languages"] || [],
                        }
                      }
                      return cvData[data as keyof typeof cvData] || [];
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <CVFormNavigation
              currentStep={currentStep}
              totalSteps={steps.length}
              onNext={() => {
                setIsNextClick(true);
              }}
              onPrev={handlePrevious}
              onSkip={() => setCurrentStep(currentStep + 1)}
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === steps.length}
              showSkip={currentStep < steps.length}
              progressPercentage={progressPercentage}
              cvData={cvData}
              onComplete={handleComplete}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* CV Preview Modal */}
      <CVPreviewModal
        isOpen={isPreviewModalOpen}
        onClose={handleCloseModal}
        onDownload={handleDownload}
      >
        <DocumentViewer
          isDownload={isDownload}
          setDownload={setIsDownload}
          cvData={cvData as any}
        />
      </CVPreviewModal>
    </motion.div>
  );
}
