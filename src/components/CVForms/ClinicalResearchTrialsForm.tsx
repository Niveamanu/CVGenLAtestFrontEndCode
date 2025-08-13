import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";

export default function ClinicalResearchTrialsForm({
  defaultValues,
  onSubmit,
  isNextClick,
  setIsNextClick,
}: IBaseFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      trials: defaultValues("Clinical Research Trials Conducted").length > 0 ? defaultValues("Clinical Research Trials Conducted") : [
        {
          "Trial Title": "",
          "Trial ID / Registration Number": "",
          "Institution / Organization": "",
          "Role / Position": "",
          "Start Date": "",
          "End Date": "",
          "Brief Description / Outcome": "",
        },
      ],
    },
  });
  useEffect(() => {
    const formContent = document.getElementById("cv-form-content");
    if (formContent) {
      formContent.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);
  useEffect(() => {
    if (isNextClick) {
      setIsNextClick(false);
      handleSubmit((data) => onSubmit(data.trials, "Clinical Research Trials Conducted"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "trials",
  });

  const addTrial = () => {
    append({
      "Trial Title": "",
      "Trial ID / Registration Number": "",
      "Institution / Organization": "",
      "Role / Position": "",
      "Start Date": "",
      "End Date": "",
      "Brief Description / Outcome": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Clinical Research Trials Conducted</h2>
      
      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Trial Title <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`trials.${index}["Trial Title"]`, {
                    required: "Trial title is required",
                  })}
                  className={
                    (errors.trials as any)?.[index]?.["Trial Title"] ? styles.error : ""
                  }
                />
                {(errors.trials as any)?.[index]?.["Trial Title"] && (
                  <span className={styles.errorText}>
                    {String((errors.trials as any)[index]["Trial Title"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Trial ID / Registration Number <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`trials.${index}["Trial ID / Registration Number"]`, {
                    required: "Trial ID is required",
                  })}
                  className={
                    (errors.trials as any)?.[index]?.["Trial ID / Registration Number"] ? styles.error : ""
                  }
                />
                {(errors.trials as any)?.[index]?.["Trial ID / Registration Number"] && (
                  <span className={styles.errorText}>
                    {String((errors.trials as any)[index]["Trial ID / Registration Number"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Institution / Organization <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`trials.${index}["Institution / Organization"]`, {
                    required: "Institution is required",
                  })}
                  className={
                    (errors.trials as any)?.[index]?.["Institution / Organization"] ? styles.error : ""
                  }
                />
                {(errors.trials as any)?.[index]?.["Institution / Organization"] && (
                  <span className={styles.errorText}>
                    {String((errors.trials as any)[index]["Institution / Organization"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Role / Position <span className={styles.required}>*</span></label>
                <select
                  {...register(`trials.${index}["Role / Position"]`, {
                    required: "Role is required",
                  })}
                  className={
                    (errors.trials as any)?.[index]?.["Role / Position"] ? styles.error : ""
                  }
                >
                  <option value="">Select role/position</option>
                  <option value="Principal Investigator">Principal Investigator</option>
                  <option value="Co-Investigator">Co-Investigator</option>
                  <option value="Research Coordinator">Research Coordinator</option>
                  <option value="Study Monitor">Study Monitor</option>
                  <option value="Data Manager">Data Manager</option>
                  <option value="Other">Other</option>
                </select>
                {(errors.trials as any)?.[index]?.["Role / Position"] && (
                  <span className={styles.errorText}>
                    {String((errors.trials as any)[index]["Role / Position"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Start Date <span className={styles.required}>*</span></label>
                <input
                  type="date"
                  {...register(`trials.${index}["Start Date"]`, {
                    required: "Start date is required",
                  })}
                  className={
                    (errors.trials as any)?.[index]?.["Start Date"] ? styles.error : ""
                  }
                />
                {(errors.trials as any)?.[index]?.["Start Date"] && (
                  <span className={styles.errorText}>
                    {String((errors.trials as any)[index]["Start Date"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>End Date</label>
                <input
                  type="date"
                  {...register(`trials.${index}["End Date"]`)}
                />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Brief Description / Outcome</label>
                <textarea
                  placeholder="Enter text"
                  {...register(`trials.${index}["Brief Description / Outcome"]`)}
                  rows={4}
                />
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeCard}
                onClick={() => remove(index)}
              >
                Remove Trial
              </button>
            )}
          </div>
        ))}

        <button type="button" className={styles.addButton} onClick={addTrial}>
          + Add Another
        </button>
      </form>
    </div>
  );
}
