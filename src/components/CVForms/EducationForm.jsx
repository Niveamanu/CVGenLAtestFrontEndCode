import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function EducationForm({ defaultValues, onSubmit }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      education: [
        {
          degree: "",
          universityName: "",
          startDate: "",
          endDate: "",
          city: "",
          state: "",
          country: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  const addEducation = () => {
    append({
      degree: "",
      universityName: "",
      startDate: "",
      endDate: "",
      city: "",
      state: "",
      country: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Education</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Degree <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`education.${index}.degree`, {
                    required: "Degree is required",
                  })}
                  className={errors.education?.[index]?.degree ? styles.error : ""}
                />
                {errors.education?.[index]?.degree && (
                  <span className={styles.errorText}>
                    {errors.education[index].degree.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>University Name <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`education.${index}.universityName`, {
                    required: "University name is required",
                  })}
                  className={errors.education?.[index]?.universityName ? styles.error : ""}
                />
                {errors.education?.[index]?.universityName && (
                  <span className={styles.errorText}>
                    {errors.education[index].universityName.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Start Date <span className={styles.required}>*</span></label>
                <input
                  type="date"
                  {...register(`education.${index}.startDate`, {
                    required: "Start date is required",
                  })}
                  className={errors.education?.[index]?.startDate ? styles.error : ""}
                />
                {errors.education?.[index]?.startDate && (
                  <span className={styles.errorText}>
                    {errors.education[index].startDate.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>End Date <span className={styles.required}>*</span></label>
                <input
                  type="date"
                  {...register(`education.${index}.endDate`, {
                    required: "End date is required",
                  })}
                  className={errors.education?.[index]?.endDate ? styles.error : ""}
                />
                {errors.education?.[index]?.endDate && (
                  <span className={styles.errorText}>
                    {errors.education[index].endDate.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`education.${index}.city`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>State</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`education.${index}.state`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Country</label>
                <select {...register(`education.${index}.country`)}>
                  <option value="">Select country</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                  <option value="DE">Germany</option>
                  <option value="FR">France</option>
                </select>
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeCard}
                onClick={() => remove(index)}
              >
                Remove Education
              </button>
            )}
          </div>
        ))}

        <button type="button" className={styles.addButton} onClick={addEducation}>
          + Add Another
        </button>
      </form>
    </div>
  );
}
