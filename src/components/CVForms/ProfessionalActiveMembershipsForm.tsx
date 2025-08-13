import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";

export default function ProfessionalActiveMembershipsForm({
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
      memberships: [
        {
          "Organisation Name": "",
          "Membership ID/Number": "",
          "Membership Type": "",
          "Status": "",
          "Start Date": "",
          "End Date": "",
          "Notes / Comments": "",
        },
      ],
      ...(defaultValues?.("Professional Active Memberships") || {}),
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
      handleSubmit((data) => onSubmit(data, "Professional Active Memberships"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "memberships",
  });

  const addMembership = () => {
    append({
      "Organisation Name": "",
      "Membership ID/Number": "",
      "Membership Type": "",
      "Status": "",
      "Start Date": "",
      "End Date": "",
      "Notes / Comments": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Professional Active Memberships</h2>

      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>
                  Organisation Name <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`memberships.${index}.Organisation Name`, {
                    required: "Organisation name is required",
                  })}
                  className={
                    (errors.memberships as any)?.[index]?.["Organisation Name"] ? styles.error : ""
                  }
                />
                {(errors.memberships as any)?.[index]?.["Organisation Name"] && (
                  <span className={styles.errorText}>
                    {String((errors.memberships as any)[index]["Organisation Name"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Membership ID/Number</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`memberships.${index}.Membership ID/Number`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Membership Type</label>
                <input
                  type="text"
                  placeholder="Enter text"
                  {...register(`memberships.${index}.Membership Type`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>
                  Status <span className={styles.required}>*</span>
                </label>
                <select
                  {...register(`memberships.${index}.Status`, {
                    required: "Status is required",
                  })}
                  className={
                    (errors.memberships as any)?.[index]?.Status ? styles.error : ""
                  }
                >
                  <option value="">Select status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                  <option value="Expired">Expired</option>
                </select>
                {(errors.memberships as any)?.[index]?.Status && (
                  <span className={styles.errorText}>
                    {String((errors.memberships as any)[index]?.Status?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Start Date</label>
                <input
                  type="text"
                  placeholder="Select month and year"
                  {...register(`memberships.${index}.Start Date`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>End Date</label>
                <input
                  type="text"
                  placeholder="Select month and year"
                  {...register(`memberships.${index}.End Date`)}
                />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Notes / Comments</label>
                <textarea
                  placeholder="Enter text"
                  {...register(`memberships.${index}.Notes / Comments`)}
                  rows={3}
                />
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeBtn}
                onClick={() => remove(index)}
              >
                Remove Membership
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className={styles.addBtn}
          onClick={addMembership}
        >
          + Add Another
        </button>
      </form>
    </div>
  );
}
