import React from "react";
import { useForm } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function PersonalDetailsForm({ defaultValues, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm({
    defaultValues: defaultValues || {
      emailAddress: "",
      fullName: "",
      namePrefix: "Dr.",
      credentials: "",
      contactNumber: "",
      address: "",
      city: "",
      state: "",
      zipcode: "",
      country: "",
      languages: [{ name: "", proficiency: "" }],
    },
  });

  const languages = watch("languages") || [{ name: "", proficiency: "" }];

  const addLanguage = () => {
    setValue("languages", [...languages, { name: "", proficiency: "" }]);
  };

  const removeLanguage = (index) => {
    if (languages.length > 1) {
      setValue("languages", languages.filter((_, i) => i !== index));
    }
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Personal Details</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>Email Address <span className={styles.required}>*</span></label>
            <input
              type="email"
              placeholder="Enter Text"
              {...register("emailAddress", {
                required: "Email address is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please enter a valid email address",
                },
              })}
              className={errors.emailAddress ? styles.error : ""}
            />
            {errors.emailAddress && (
              <span className={styles.errorText}>{errors.emailAddress.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Full Name <span className={styles.required}>*</span></label>
            <div className={styles.nameInput}>
              <select {...register("namePrefix")}>
                <option value="Dr.">Dr.</option>
                <option value="Mr.">Mr.</option>
                <option value="Ms.">Ms.</option>
                <option value="Mrs.">Mrs.</option>
              </select>
              <input
                type="text"
                placeholder="Enter Text"
                {...register("fullName", {
                  required: "Full name is required",
                })}
                className={errors.fullName ? styles.error : ""}
              />
            </div>
            {errors.fullName && (
              <span className={styles.errorText}>{errors.fullName.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Credentials <span className={styles.required}>*</span></label>
            <select
              {...register("credentials", {
                required: "Please select credentials",
              })}
              className={errors.credentials ? styles.error : ""}
            >
              <option value="">Select credentials</option>
              <option value="MD">MD</option>
              <option value="PhD">PhD</option>
              <option value="DO">DO</option>
              <option value="RN">RN</option>
              <option value="NP">NP</option>
            </select>
            {errors.credentials && (
              <span className={styles.errorText}>{errors.credentials.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Contact Number <span className={styles.required}>*</span></label>
            <input
              type="tel"
              placeholder="Enter Text"
              {...register("contactNumber", {
                required: "Contact number is required",
              })}
              className={errors.contactNumber ? styles.error : ""}
            />
            {errors.contactNumber && (
              <span className={styles.errorText}>{errors.contactNumber.message}</span>
            )}
          </div>

          <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
            <label>Address</label>
            <textarea
              placeholder="Enter Text"
              {...register("address")}
              rows="3"
            />
          </div>

          <div className={styles.formGroup}>
            <label>City</label>
            <input
              type="text"
              placeholder="Enter Text"
              {...register("city")}
            />
          </div>

          <div className={styles.formGroup}>
            <label>State</label>
            <input
              type="text"
              placeholder="Enter Text"
              {...register("state")}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Zipcode</label>
            <input
              type="text"
              placeholder="Enter Text"
              {...register("zipcode")}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Country <span className={styles.required}>*</span></label>
            <select
              {...register("country", {
                required: "Please select a country",
              })}
              className={errors.country ? styles.error : ""}
            >
              <option value="">Select country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
              <option value="DE">Germany</option>
              <option value="FR">France</option>
            </select>
            {errors.country && (
              <span className={styles.errorText}>{errors.country.message}</span>
            )}
          </div>
        </div>

        {/* Languages Section */}
        <div className={styles.languagesSection}>
          <div className={styles.languagesHeader}>
            <h3>Languages (optional)</h3>
            <button type="button" className={styles.toggleBtn}>▼</button>
          </div>
          
          <div className={styles.languageGrid}>
            {languages.map((language, index) => (
              <div key={index} className={styles.languageRow}>
                <div className={styles.formGroup}>
                  <label>Language Name</label>
                  <input
                    type="text"
                    placeholder="Enter text"
                    {...register(`languages.${index}.name`)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Proficiency Level</label>
                  <input
                    type="text"
                    placeholder="Enter text"
                    {...register(`languages.${index}.proficiency`)}
                  />
                </div>
                {languages.length > 1 && (
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => removeLanguage(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          
          <button type="button" className={styles.addLanguageBtn} onClick={addLanguage}>
            + Add Language
          </button>
        </div>
      </form>
    </div>
  );
}
