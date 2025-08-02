import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function ResearchAffiliationsForm({ defaultValues, onSubmit }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      affiliations: [
        {
          institutionName: "",
          researchArea: "",
          position: "",
          startDate: "",
          endDate: "",
          projectTitle: "",
          address: "",
          city: "",
          state: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "affiliations",
  });

  const addAffiliation = () => {
    append({
      institutionName: "",
      researchArea: "",
      position: "",
      startDate: "",
      endDate: "",
      projectTitle: "",
      address: "",
      city: "",
      state: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Research Affiliations</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Institution Name <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`affiliations.${index}.institutionName`, {
                    required: "Institution name is required",
                  })}
                  className={errors.affiliations?.[index]?.institutionName ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.institutionName && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].institutionName.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Research Area / Focus <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`affiliations.${index}.researchArea`, {
                    required: "Research area is required",
                  })}
                  className={errors.affiliations?.[index]?.researchArea ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.researchArea && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].researchArea.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Position / Role <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`affiliations.${index}.position`, {
                    required: "Position is required",
                  })}
                  className={errors.affiliations?.[index]?.position ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.position && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].position.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Start Date <span className={styles.required}>*</span></label>
                <select
                  {...register(`affiliations.${index}.startDate`, {
                    required: "Start date is required",
                  })}
                  className={errors.affiliations?.[index]?.startDate ? styles.error : ""}
                >
                  <option value="">Select year</option>
                  {Array.from({ length: 50 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
                {errors.affiliations?.[index]?.startDate && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].startDate.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>End Date</label>
                <select {...register(`affiliations.${index}.endDate`)}>
                  <option value="">Select year</option>
                  {Array.from({ length: 50 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Project Title / Description</label>
                <textarea
                  placeholder="Lorem ipsum"
                  {...register(`affiliations.${index}.projectTitle`)}
                  rows="4"
                />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Address</label>
                <textarea
                  placeholder="Lorem ipsum"
                  {...register(`affiliations.${index}.address`)}
                  rows="3"
                />
              </div>

              <div className={styles.formGroup}>
                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.city`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>State</label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.state`)}
                />
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeCard}
                onClick={() => remove(index)}
              >
                Remove Affiliation
              </button>
            )}
          </div>
        ))}

        <button type="button" className={styles.addButton} onClick={addAffiliation}>
          + Add Another
        </button>
      </form>
    </div>
  );
}
