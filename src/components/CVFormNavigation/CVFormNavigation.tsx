import React from "react";
import { motion } from "framer-motion";
import styles from "./CVFormNavigation.module.scss";

export default function CVFormNavigation({ 
  currentStep, 
  totalSteps, 
  onNext, 
  onPrev, 
  onSkip, 
  isFirstStep = false,
  isLastStep = false,
  showSkip = false,
  nextButtonText = "Next",
  prevButtonText = "Prev"
}) {
  return (
    <motion.div 
      className={styles.navigationContainer}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className={styles.navigationContent}>
        {/* Skip Button */}
        <div className={styles.leftSection}>
          {showSkip && (
            <button 
              type="button" 
              className={styles.skipBtn} 
              onClick={onSkip}
            >
              Skip &gt;&gt;
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {/* <div className={styles.stepIndicator}>
          <span className={styles.stepText}>
            Step {currentStep} of {totalSteps}
          </span>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div> */}

        {/* Action Buttons */}
        <div className={styles.actionButtons}>
          {!isFirstStep && (
            <button 
              type="button" 
              className={styles.prevBtn} 
              onClick={onPrev}
            >
              {prevButtonText}
            </button>
          )}
          <button 
            type="button" 
            className={styles.nextBtn} 
            onClick={onNext}
          >
            {isLastStep ? "Complete" : nextButtonText}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
