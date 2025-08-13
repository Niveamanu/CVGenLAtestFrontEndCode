import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomSelect, CustomInput } from "../FormGroup";
import { countryOptions, stateOptions } from "../FormGroup/selectOptions";

export default function HospitalAffiliationsForm({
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
    watch,
  } = useForm({
    defaultValues: {
      affiliations: [
        ...(defaultValues?.("Hospital Affiliations").length > 0 ? defaultValues?.("Hospital Affiliations") : [{
          "Hospital Name": "",
          "Department / Specialty": "",
          "Position / Role": "",
          "Contact Details": "",
          "From Date": "",
          "To Date": "",
          city: "",
          state: "",
          zipcode: "",
          country: "",
        }]),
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
      handleSubmit((data) => {
        const processedData = {
          ...data,
          affiliations: data.affiliations.map((affiliation: any) => {
            const { city, state, zipcode, country, ...rest } = affiliation;
            const contactDetails = [city, state, zipcode, country]
              .filter(Boolean)
              .join(', ');
            
            return {
              ...rest,
              "Contact Details": contactDetails || affiliation["Contact Details"] || "",
            };
          }),
        };
        onSubmit(processedData.affiliations, "Hospital Affiliations");
      })();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "affiliations",
  });

  const addAffiliation = () => {
    append({
      "Hospital Name": "",
      "Department / Specialty": "",
      "Position / Role": "",
      "Contact Details": "",
      "From Date": "",
      "To Date": "",
      city: "",
      state: "",
      zipcode: "",
      country: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Hospital Affiliations</h2>
      
      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <CustomInput
                label="Hospital Name"
                name={`affiliations.${index}.Hospital Name`}
                placeholder="Enter Text"
                register={register}
                validation={{
                  required: "Hospital name is required",
                }}
                error={(errors.affiliations as any)?.[index]?.["Hospital Name"]}
                required
              />

              <CustomInput
                label="Department / Specialty"
                name={`affiliations.${index}.Department / Specialty`}
                placeholder="Enter text"
                register={register}
              />

              <CustomInput
                label="Position / Role"
                name={`affiliations.${index}.Position / Role`}
                placeholder="Enter Text"
                register={register}
              />

              <div style={{ gridColumn: "1 / -1" }}>
                <CustomInput
                  label="Contact Details"
                  name={`affiliations.${index}.Contact Details`}
                  placeholder="e.g., Miami, Florida"
                  register={register}
                />
              </div>

              <CustomInput
                label="From Date"
                name={`affiliations.${index}.From Date`}
                placeholder="Enter date"
                register={register}
              />

              <CustomInput
                label="To Date"
                name={`affiliations.${index}.To Date`}
                placeholder="Enter date"
                register={register}
              />

              <CustomInput
                label="City"
                name={`affiliations.${index}.city`}
                placeholder="Enter city"
                register={register}
              />

              <div className={styles.formGroup}>
                <Controller
                  name={`affiliations.${index}.state`}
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

              <CustomInput
                label="Zip Code"
                name={`affiliations.${index}.zipcode`}
                placeholder="Enter zip code"
                register={register}
              />

              <div className={styles.formGroup}>
                <Controller
                  name={`affiliations.${index}.country`}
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
          <button type="button" className={styles.addButton} onClick={addAffiliation}>
            + Add Another
          </button>
        </div>
      </form>
    </div>
  );
}
