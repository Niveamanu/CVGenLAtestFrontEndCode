import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";

export default function ProfessionalExperienceForm({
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
      experiences: [
        {
          "Job Title": "",
          "Organization/Hospital Name": "",
          "Start Date": "",
          "End Date": "",
          "City": "",
          "State": "",
          "Country": "",
        },
      ],
      ...(defaultValues?.("Professional Experience") || {}),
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
      handleSubmit((data) => onSubmit(data, "Professional Experience"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experiences",
  });

  const addExperience = () => {
    append({
      "Job Title": "",
      "Organization/Hospital Name": "",
      "Start Date": "",
      "End Date": "",
      "City": "",
      "State": "",
      "Country": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Professional Experience</h2>

      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>
                  Job Title <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`experiences.${index}.Job Title`, {
                    required: "Job title is required",
                  })}
                  className={
                    (errors.experiences as any)?.[index]?.["Job Title"] ? styles.error : ""
                  }
                />
                {(errors.experiences as any)?.[index]?.["Job Title"] && (
                  <span className={styles.errorText}>
                    {String((errors.experiences as any)[index]["Job Title"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>
                  Organization/Hospital Name <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`experiences.${index}.Organization/Hospital Name`, {
                    required: "Organization/Hospital name is required",
                  })}
                  className={
                    (errors.experiences as any)?.[index]?.["Organization/Hospital Name"] ? styles.error : ""
                  }
                />
                {(errors.experiences as any)?.[index]?.["Organization/Hospital Name"] && (
                  <span className={styles.errorText}>
                    {String((errors.experiences as any)[index]["Organization/Hospital Name"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>
                  Start Date <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Select month and year"
                  {...register(`experiences.${index}.Start Date`, {
                    required: "Start date is required",
                  })}
                  className={
                    (errors.experiences as any)?.[index]?.["Start Date"] ? styles.error : ""
                  }
                />
                {(errors.experiences as any)?.[index]?.["Start Date"] && (
                  <span className={styles.errorText}>
                    {String((errors.experiences as any)[index]["Start Date"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>End Date</label>
                <input
                  type="text"
                  placeholder="Select month and year"
                  {...register(`experiences.${index}.End Date`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`experiences.${index}.City`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>State</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`experiences.${index}.State`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Country</label>
                <input
                  type="text"
                  placeholder="Select country"
                  {...register(`experiences.${index}.Country`)}
                />
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeBtn}
                onClick={() => remove(index)}
              >
                Remove Experience
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className={styles.addBtn}
          onClick={addExperience}
        >
          + Add Another
        </button>
      </form>
    </div>
  );
}
