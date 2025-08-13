import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomSelect, CustomInput } from "../FormGroup";
import {
  namePrefixOptions,
  stateOptions,
  countryOptions,
  languageProficiencyOptions,
} from "../FormGroup/selectOptions";
import { a } from "framer-motion/dist/types.d-Cjd591yU";

interface PersonalInfo {
  "Email Address": string;
  "Full Name": string;
  Credentials: string;
  "Contact Number": string;
  Address: string;
  City: string;
  State: string;
  Zipcode: string;
  Country: string;
  namePrefix?: string;
  languages?: { name: string; proficiency: string }[];
}
export default function PersonalDetailsForm({
  defaultValues,
  onSubmit,
  isNextClick,
  setIsNextClick,
}: IBaseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control,
    setValue,
  } = useForm({
    defaultValues: {
      "Email Address": "",
      "Full Name": "",
      namePrefix: "Dr.",
      Credentials: "",
      "Contact Number": "",
      Address: "",
      City: "",
      State: "",
      Zipcode: "",
      Country: "",
      languages: [
        {
          "Language Name": "",
          "Proficiency Level": "",
          "Certification / Qualification": "",
        },
      ],
      ...(defaultValues?.("Personal Information") || {}),
    },
  });

  const languages = watch("languages") || [
    {
      "Language Name": "",
      "Proficiency Level": "",
      "Certification / Qualification": "",
    },
  ];

  const addLanguage = () => {
    setValue("languages", [
      ...languages,
      {
        "Language Name": "",
        "Proficiency Level": "",
        "Certification / Qualification": "",
      },
    ]);
  };

  const removeLanguage = (index: number) => {
    if (languages.length > 1) {
      setValue(
        "languages",
        languages.filter((_: any, i: any) => i !== index)
      );
    }
  };

  const [showLanguages, setShowLanguages] = useState(true);

  const handleToggleLanguages = () => setShowLanguages((prev) => !prev);

  useEffect(() => {
    if (isNextClick) {
      setIsNextClick(false);
      handleSubmit((data) => onSubmit(data, "Personal Information"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);
  useEffect(() => {
    const formContent = document.getElementById("cv-form-content");
    if (formContent) {
      formContent.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);
  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Personal Details</h2>

      <form>
        <div className={styles.formGrid}>
          <CustomInput
            label="Email Address"
            name="Email Address"
            type="email"
            placeholder="Enter Text"
            register={register}
            validation={{
              required: "Email address is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Please enter a valid email address",
              },
            }}
            error={errors["Email Address"]}
            required
          />

          <CustomInput
            type="text"
            label="Full Name"
            placeholder="Enter Full Name"
            register={register}
            name="Full Name"
            error={errors["Full Name"]}
            required
            validation={{ required: "Full name is required" }}
          />

          <CustomInput
            label="Credentials"
            name="Credentials"
            type="text"
            placeholder="e.g., MD, MPH, MBA, FACC"
            register={register}
            validation={{
              required: "Credentials are required",
            }}
            error={errors["Credentials"]}
            required
          />

          <CustomInput
            label="Contact Number"
            name="Contact Number"
            type="tel"
            placeholder="Enter Text"
            register={register}
            validation={{
              required: "Contact number is required",
            }}
            error={errors["Contact Number"]}
            required
          />

          <div style={{ gridColumn: "1 / -1" }}>
            <CustomInput
              label="Address"
              name="Address"
              placeholder="Enter Text"
              register={register}
              isTextarea={true}
              rows={3}
            />
          </div>

          <CustomInput
            label="City"
            name="City"
            placeholder="Enter Text"
            register={register}
          />

          <CustomInput
            label="State"
            name="State"
            placeholder="Enter Text"
            register={register}
          />

          <CustomInput
            label="Zipcode"
            name="Zipcode"
            placeholder="Enter Text"
            register={register}
          />

          <div className={styles.formGroup}>
            <Controller
              name={`Country`}
              control={control}
              render={({ field }) => (
                <CustomSelect
                  label="Country"
                  options={countryOptions}
                  value={
                    countryOptions.find(
                      (option) => option.value === field.value
                    ) || null
                  }
                  onChange={(selectedOption) =>
                    {
                      return field.onChange(selectedOption?.value || "")
                    }
                  }
                  placeholder="Select country"
                  isClearable
                />
              )}
            />
            {errors["Country"] && (
              <span className={styles.errorText}>
                {String(errors["Country"]?.message)}
              </span>
            )}
          </div>
        </div>

        {/* Languages Section */}
        <div className={styles.languagesSection}>
          <div className={styles.languagesHeader}>
            <h3>Languages (optional)</h3>
            <div
            style={{
              cursor: 'pointer',
              transform: showLanguages ? 'rotate(0deg)' : 'rotate(180deg)',
              transition: 'transform 0.2s',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={handleToggleLanguages}
            >
              <svg
                width="12" height="8" viewBox="0 0 12 8" fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.59 0.296875L6 4.87687L1.41 0.296875L0 1.70687L6 7.70687L12 1.70687L10.59 0.296875Z" fill="black" fillOpacity="0.54"/>
              </svg>
            </div>
          </div>
          {showLanguages && (
            <>
              <div className={styles.languageGrid}>
                {languages.map((language: any, index: number) => (
                  <div
                    key={index}
                    style={{ position: "relative" }}
                  >
                    <div className={styles.languageRow}>
                      <CustomInput
                        label="Language Name"
                        name={`languages.${index}."Language Name"`}
                        placeholder="Enter text"
                        register={register}
                      />
                      <div className={styles.formGroup}>
                        <Controller
                          name={`languages.${index}."Proficiency Level"`}
                          control={control}
                          render={({ field }) => (
                            <CustomSelect
                              label="Proficiency Level"
                              options={languageProficiencyOptions}
                              value={
                                languageProficiencyOptions.find(
                                  (option) => option.value === field.value
                                ) || null
                              }
                              onChange={(selectedOption) =>
                                field.onChange(selectedOption?.value || "")
                              }
                              placeholder="Select proficiency"
                              isClearable
                            />
                          )}
                        />
                      </div>
                      {languages.length > 1 && (
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            right: 0,
                            cursor: "pointer",
                            zIndex: 1000,
                          }}
                        >
                          <svg
                            className={styles.removeBtn}
                            onClick={() => removeLanguage(index)}
                            width="40px"
                            height="20px"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12 12V16M10 14H14M18 6L17.1991 18.0129C17.129 19.065 17.0939 19.5911 16.8667 19.99C16.6666 20.3412 16.3648 20.6235 16.0011 20.7998C15.588 21 15.0607 21 14.0062 21H9.99377C8.93927 21 8.41202 21 7.99889 20.7998C7.63517 20.6235 7.33339 20.3412 7.13332 19.99C6.90607 19.5911 6.871 19.065 6.80086 18.0129L6 6M4 6H20M16 6L15.7294 5.18807C15.4671 4.40125 15.3359 4.00784 15.0927 3.71698C14.8779 3.46013 14.6021 3.26132 14.2905 3.13878C13.9376 3 13.523 3 12.6936 3H11.3064C10.477 3 10.0624 3 9.70951 3.13878C9.39792 3.26132 9.12208 3.46013 8.90729 3.71698C8.66405 4.00784 8.53292 4.40125 8.27064 5.18807L8 6"
                              stroke="#FF0000FF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className={styles.languageRow}>
                      <CustomInput
                        label="Certification / Qualification"
                        name={`languages.${index}."Certification / Qualification"`}
                        placeholder="Enter text"
                        register={register}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="d-flex justify-content-center align-items-center">
                <button
                  type="button"
                  className={styles.addLanguageBtn}
                  onClick={addLanguage}
                >
                  + Add Language
                </button>
              </div>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
