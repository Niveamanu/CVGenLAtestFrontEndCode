import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomSelect, CustomInput } from "../FormGroup";
import { countryOptions, stateOptions, yearOptions } from "../FormGroup/selectOptions";

export default function EducationForm({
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
      education: defaultValues?.("Education").length > 0 ? defaultValues?.("Education") : [
        {
          "Start Year": "",
          "End Year": "",
          "Degree": "",
          "Unviersity Name": "",
          "City": "",
          "State": "",
          "Country": "",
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
      handleSubmit((data) => onSubmit(data.education, "Education"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  const addEducation = () => {
    append({
      "Start Year": "",
      "End Year": "",
      "Degree": "",
      "Unviersity Name": "",
      "City": "",
      "State": "",
      "Country": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Education</h2>
      
      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <Controller
                  name={`education.${index}.Start Year`}
                  control={control}
                  rules={{ required: "Start year is required" }}
                  render={({ field }) => (
                    <CustomSelect
                      label="Start Year"
                      options={yearOptions}
                      value={yearOptions.find(option => option.value === field.value) || null}
                      onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                      placeholder="Select year"
                      required
                      error={(errors.education as any)?.[index]?.["Start Year"]}
                    />
                  )}
                />
              </div>

              <div className={styles.formGroup}>
                <Controller
                  name={`education.${index}.End Year`}
                  control={control}
                  rules={{ required: "End year is required" }}
                  render={({ field }) => (
                    <CustomSelect
                      label="End Year"
                      options={yearOptions}
                      value={yearOptions.find(option => option.value === field.value) || null}
                      onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                      placeholder="Select year"
                      required
                      error={(errors.education as any)?.[index]?.["End Year"]}
                    />
                  )}
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <CustomInput
                  label="Degree"
                  name={`education.${index}.Degree`}
                  placeholder="e.g., Medical Doctorate (M.D.)"
                  register={register}
                  validation={{
                    required: "Degree is required",
                  }}
                  error={(errors.education as any)?.[index]?.Degree}
                  required
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <CustomInput
                  label="University Name"
                  name={`education.${index}.Unviersity Name`}
                  placeholder="e.g., University of Miami Miller School of Medicine"
                  register={register}
                  validation={{
                    required: "University name is required",
                  }}
                  error={(errors.education as any)?.[index]?.["Unviersity Name"]}
                  required
                />
              </div>

              <CustomInput
                label="City"
                name={`education.${index}.City`}
                placeholder="e.g., Miami"
                register={register}
              />

              <div className={styles.formGroup}>
                <Controller
                  name={`education.${index}.State`}
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      label="State"
                      options={stateOptions}
                      value={stateOptions.find(option => option.value === field.value) || null}
                      onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                      placeholder="Select state"
                      isClearable
                    />
                  )}
                />
              </div>

              <div className={styles.formGroup}>
                <Controller
                  name={`education.${index}.Country`}
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      label="Country"
                      options={countryOptions}
                      value={countryOptions.find(option => option.value === field.value) || null}
                      onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                      placeholder="Select country"
                      isClearable
                    />
                  )}
                />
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
