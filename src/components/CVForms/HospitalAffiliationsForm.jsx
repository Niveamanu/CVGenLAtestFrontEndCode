import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function HospitalAffiliationsForm({ defaultValues, onSubmit }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      affiliations: [
        {
          hospitalName: "",
          department: "",
          position: "",
          fromDate: "",
          toDate: "",
          city: "",
          state: "",
          zipcode: "",
          country: "",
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
      hospitalName: "",
      department: "",
      position: "",
      fromDate: "",
      toDate: "",
      city: "",
      state: "",
      zipcode: "",
      country: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Hospital Affiliations</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Hospital Name <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.hospitalName`, {
                    required: "Hospital name is required",
                  })}
                  className={errors.affiliations?.[index]?.hospitalName ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.hospitalName && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].hospitalName.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Department / Specialty <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`affiliations.${index}.department`, {
                    required: "Department is required",
                  })}
                  className={errors.affiliations?.[index]?.department ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.department && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].department.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Position / Role <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter Text"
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
                <label>From Date</label>
                <input
                  type="date"
                  {...register(`affiliations.${index}.fromDate`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>To Date</label>
                <input
                  type="date"
                  {...register(`affiliations.${index}.toDate`)}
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

              <div className={styles.formGroup}>
                <label>Zipcode</label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.zipcode`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Country</label>
                <select {...register(`affiliations.${index}.country`)}>
                  <option value="">Select tone</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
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
