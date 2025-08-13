import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomSelect, CustomInput } from "../FormGroup";
import { countryOptions, stateOptions, yearOptions } from "../FormGroup/selectOptions";

export default function ResearchAffiliationsForm({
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
      affiliations:
        defaultValues("Research Affiliations").length > 0
          ? defaultValues("Research Affiliations")
          : [
              {
                "Institution Name": "",
                "Research Area / Focus": "",
                "Position / Role": "",
                "Start Date": "",
                "End Date": "",
                "Project Title / Description": "",
                Address: "",
                City: "",
                State: "",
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
    console.log(
      "Research Affiliations Form defaultValues",
      defaultValues("Research Affiliations")
    );
    if (isNextClick) {
      setIsNextClick(false);
      handleSubmit((data) =>
        onSubmit(data.affiliations, "Research Affiliations")
      )();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "affiliations",
  });

  const addAffiliation = () => {
    append({
      "Institution Name": "",
      "Research Area / Focus": "",
      "Position / Role": "",
      "Start Date": "",
      "End Date": "",
      "Project Title / Description": "",
      Address: "",
      City: "",
      State: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Research Affiliations</h2>
      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <CustomInput
                label="Institution Name"
                name={`affiliations.${index}.Institution Name`}
                placeholder="Enter text"
                register={register}
                validation={{
                  required: "Institution name is required",
                }}
                error={(errors.affiliations as any)?.[index]?.["Institution Name"]}
                required
              />

              <CustomInput
                label="Research Area / Focus"
                name={`affiliations.${index}.Research Area / Focus`}
                placeholder="Enter text"
                register={register}
                validation={{
                  required: "Research area is required",
                }}
                error={(errors.affiliations as any)?.[index]?.["Research Area / Focus"]}
                required
              />

              <CustomInput
                label="Position / Role"
                name={`affiliations.${index}.Position / Role`}
                placeholder="Enter text"
                register={register}
                validation={{
                  required: "Position is required",
                }}
                error={(errors.affiliations as any)?.[index]?.["Position / Role"]}
                required
              />

              <div className={styles.formGroup}>
                <label>
                  Start Date <span className={styles.required}>*</span>
                </label>
                <Controller
                  name={`affiliations.${index}.Start Date`}
                  control={control}
                  rules={{ required: "Start date is required" }}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={yearOptions}
                      error={
                        (errors.affiliations as any)?.[index]?.["Start Date"]
                          ?.message
                      }
                    />
                  )}
                />
              </div>

              <div className={styles.formGroup}>
                <Controller
                  name={`affiliations.${index}.End Date`}
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={yearOptions}
                      label="End Date"
                    />
                  )}
                />
              </div>

              <div
                className={styles.formGroup}
                style={{ gridColumn: "1 / -1" }}
              >
                <label>Project Title / Description</label>
                <textarea
                  placeholder="Lorem ipsum"
                  {...register(
                    `affiliations.${index}.Project Title / Description`
                  )}
                  rows={4}
                />
              </div>

              <div
                className={styles.formGroup}
                style={{ gridColumn: "1 / -1" }}
              >
                <label>Address</label>
                <textarea
                  placeholder="Lorem ipsum"
                  {...register(`affiliations.${index}.Address`)}
                  rows={3}
                />
              </div>

              <div className={styles.formGroup}>
                <label>City</label>
                <CustomInput
                  register={register}
                  name={`affiliations.${index}.City`}
                  placeholder="Enter Text"
                />
              </div>

              <div className={styles.formGroup}>
                <label>State</label>
                <CustomInput
                  register={register}
                  name={`affiliations.${index}.State`}
                  placeholder="Enter Text"
                />
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                className={styles.removeCard}
                onClick={() => remove(index)}
                style={{
                  position: "absolute",
                  top: "-18px",
                }}
              >
                Remove Affiliation
              </button>
            )}
          </div>
        ))}
        <div className="d-flex justify-content-center align-items-center">
          <button
            type="button"
            className={styles.addButton}
            onClick={addAffiliation}
          >
            + Add Another
          </button>
        </div>
      </form>
    </div>
  );
}
