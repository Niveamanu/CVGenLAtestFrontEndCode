import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function FlourishSiteAffiliationsForm({ defaultValues, onSubmit }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      affiliations: [
        {
          siteName: "",
          ctmsSiteName: "",
          siteAddress: "",
          city: "",
          state: "",
          zipcode: "",
          country: "",
          description: "",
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
      siteName: "",
      ctmsSiteName: "",
      siteAddress: "",
      city: "",
      state: "",
      zipcode: "",
      country: "",
      description: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Flourish Site Affiliations</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Site Name <span className={styles.required}>*</span></label>
                <select
                  {...register(`affiliations.${index}.siteName`, {
                    required: "Site name is required",
                  })}
                  className={errors.affiliations?.[index]?.siteName ? styles.error : ""}
                >
                  <option value="">Select site name</option>
                  <option value="Site A">Site A</option>
                  <option value="Site B">Site B</option>
                  <option value="Site C">Site C</option>
                </select>
                {errors.affiliations?.[index]?.siteName && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].siteName.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>CTMS Site Name <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.ctmsSiteName`, {
                    required: "CTMS site name is required",
                  })}
                  className={errors.affiliations?.[index]?.ctmsSiteName ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.ctmsSiteName && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].ctmsSiteName.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Site Address</label>
                <textarea
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.siteAddress`)}
                  rows="3"
                />
              </div>

              <div className={styles.formGroup}>
                <label>City <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.city`, {
                    required: "City is required",
                  })}
                  className={errors.affiliations?.[index]?.city ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.city && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].city.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>State <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.state`, {
                    required: "State is required",
                  })}
                  className={errors.affiliations?.[index]?.state ? styles.error : ""}
                />
                {errors.affiliations?.[index]?.state && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].state.message}
                  </span>
                )}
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
                <label>Country <span className={styles.required}>*</span></label>
                <select
                  {...register(`affiliations.${index}.country`, {
                    required: "Country is required",
                  })}
                  className={errors.affiliations?.[index]?.country ? styles.error : ""}
                >
                  <option value="">Select country</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
                {errors.affiliations?.[index]?.country && (
                  <span className={styles.errorText}>
                    {errors.affiliations[index].country.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Description of Affiliation</label>
                <textarea
                  placeholder="Enter Text"
                  {...register(`affiliations.${index}.description`)}
                  rows="4"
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
