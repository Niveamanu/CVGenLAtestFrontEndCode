import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomInput, CustomSelect } from "../FormGroup";
import { countryOptions } from "../FormGroup/selectOptions";

const siteNameOptions = [
  { value: "", label: "Select site name" },
  { value: "Flourish Research – North Miami", label: "Flourish Research – North Miami" },
  { value: "Flourish Research", label: "Flourish Research" },
  { value: "Flourish Research – Boca Raton", label: "Flourish Research – Boca Raton" },
];

export default function FlourishSiteAffiliationsForm({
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
      affiliations: [
        ...(defaultValues?.("Flourish Site Affiliations").length > 0 ? defaultValues?.("Flourish Site Affiliations") : [{
          "Site Name": "",
          "CTMS Site Name": "",
          "Site Address": "",
          "City": "",
          "State": "",
          "Zipcode": "",
          "Country": "",
          "Description of Affiliation": "",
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
      handleSubmit((data) => onSubmit(data.affiliations, "Flourish Site Affiliations"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "affiliations",
  });

  const addAffiliation = () => {
    append({
      "Site Name": "",
      "CTMS Site Name": "",
      "Site Address": "",
      "City": "",
      "State": "",
      "Zipcode": "",
      "Country": "",
      "Description of Affiliation": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Flourish Site Affiliations</h2>

      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <Controller
                name={`affiliations.${index}.Site Name`}
                control={control}
                rules={{ required: "Site name is required" }}
                render={({ field }) => (
                  <CustomSelect
                    {...field}
                    label="Site Name"
                    options={siteNameOptions}
                    required={true}
                    error={(errors.affiliations as any)?.[index]?.["Site Name"]?.message}
                  />
                )}
              />

              <CustomInput
                name={`affiliations.${index}.CTMS Site Name`}
                register={register}
                validation={{ required: "CTMS site name is required" }}
                label="CTMS Site Name"
                placeholder="Enter Text"
                required={true}
                error={(errors.affiliations as any)?.[index]?.["CTMS Site Name"]?.message}
              />

              <div style={{ gridColumn: "1 / -1" }}>
                <CustomInput
                  name={`affiliations.${index}.Site Address`}
                  register={register}
                  label="Site Address"
                  placeholder="Enter Text"
                  isTextarea={true}
                  rows={3}
                />
              </div>

              <CustomInput
                name={`affiliations.${index}.City`}
                register={register}
                validation={{ required: "City is required" }}
                label="City"
                placeholder="Enter Text"
                required={true}
                error={(errors.affiliations as any)?.[index]?.City?.message}
              />

              <CustomInput
                name={`affiliations.${index}.State`}
                register={register}
                validation={{ required: "State is required" }}
                label="State"
                placeholder="Enter Text"
                required={true}
                error={(errors.affiliations as any)?.[index]?.State?.message}
              />

              <CustomInput
                name={`affiliations.${index}.Zipcode`}
                register={register}
                label="Zipcode"
                placeholder="Enter Text"
              />

              <Controller
                name={`affiliations.${index}.Country`}
                control={control}
                rules={{ required: "Country is required" }}
                render={({ field }) => (
                  <CustomSelect
                    {...field}
                    value={field.value}
                    label="Country"
                    options={countryOptions}
                    required={true}
                    error={(errors.affiliations as any)?.[index]?.Country?.message}
                  />
                )}
              />

              <div style={{ gridColumn: "1 / -1" }}>
                <CustomInput
                  name={`affiliations.${index}.Description of Affiliation`}
                  register={register}
                  label="Description of Affiliation"
                  placeholder="Enter Text"
                  isTextarea={true}
                  rows={4}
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
