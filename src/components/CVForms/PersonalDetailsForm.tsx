import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomSelect, CustomInput } from "../FormGroup";
import {
  stateOptions,
  countryOptions,
  languageProficiencyOptions,
} from "../FormGroup/selectOptions";
import { CommonService } from "../../api/services/common";
import { useApiClient } from "../../hooks/useApiClient";

interface PersonalInfo {
  "First Name": string;
  "Middle Name": string;
  "Last Name": string;
  "Degree Title": string[];
  "Certifications": string;
  "Business Number": string;
  "Business Email Address": string;
  languages?: { name: string; proficiency: string }[];
}

interface CredentialsResponse {
  "Degree Title": string[];
  "Certifications": string[];
}

// Helper function to parse degree titles from various formats
const parseDegreeTitles = (degreeTitle: any): string[] => {
  if (!degreeTitle) return [];
  
  // If it's already an array, return as is
  if (Array.isArray(degreeTitle)) {
    return degreeTitle;
  }
  
  // If it's a string, split by comma and trim whitespace
  if (typeof degreeTitle === 'string') {
    return degreeTitle.split(',').map(title => title.trim()).filter(title => title.length > 0);
  }
  
  return [];
};

// Helper function to get all available options including custom ones
const getAllDegreeOptions = (currentValues: string[], degreeTitleOptions: Array<{value: string, label: string}>) => {
  const customOptions = currentValues
    .filter(value => !degreeTitleOptions.find(option => option.value === value))
    .map(value => ({ value, label: value }));
  
  return [...degreeTitleOptions, ...customOptions];
};
 
export default function PersonalDetailsForm({
  defaultValues,
  onSubmit,
  isNextClick,
  setIsNextClick,
}: IBaseFormProps) {
  
  const { store } = useApiClient();
  const [degreeTitleOptions, setDegreeTitleOptions] = useState<Array<{value: string, label: string}>>([]);
  const [isLoadingCredentials, setIsLoadingCredentials] = useState(true);
  
  // Fetch degree titles from API
  useEffect(() => {
    const fetchCredentials = async () => {
      try {
        setIsLoadingCredentials(true);
        const commonService = new CommonService(store);
        const response = await commonService.getCredentials();
        
        if (response && response.data && (response.data as CredentialsResponse)["Degree Title"]) {
          const credentialsData = response.data as CredentialsResponse;
          const options = credentialsData["Degree Title"].map((title: string) => ({
            value: title,
            label: title
          }));
          setDegreeTitleOptions(options);
        }
      } catch (error) {
        console.error("Failed to fetch credentials:", error);
        // Fallback to empty array if API fails
        setDegreeTitleOptions([]);
      } finally {
        setIsLoadingCredentials(false);
      }
    };

    fetchCredentials();
  }, [store]);

  // Debug logging for default values
  useEffect(() => {
    console.log("PersonalDetailsForm - defaultValues prop:", defaultValues);
    console.log("PersonalDetailsForm - Personal Information data:", defaultValues?.("Personal Information"));
    console.log("PersonalDetailsForm - All defaultValues keys:", defaultValues ? Object.keys(defaultValues) : "No defaultValues");
  }, [defaultValues]);

  // Parse degree titles from default values
  const defaultDegreeTitles = parseDegreeTitles(
    defaultValues?.("Personal Information")?.["Degree Title"]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control,
    setValue,
  } = useForm({
    defaultValues: {
      "First Name": "",
      "Middle Name": "",
      "Last Name": "",
      "Degree Title": defaultDegreeTitles,
      "Certifications": "",
      "Business Number": "",
      "Business Email Address": "",
      languages: [
        {
          "Language Name": "",
          "Proficiency Level": "",
          "Certification / Qualification": "",
        },
      ],
      ...(defaultValues?.("Personal Information") || {}),
    },
    mode: "onChange",
  });

  // Debug logging for final form values
  useEffect(() => {
    const formValues = {
      "First Name": "",
      "Middle Name": "",
      "Last Name": "",
      "Degree Title": defaultDegreeTitles,
      "Certifications": "",
      "Business Number": "",
      "Business Email Address": "",
      languages: [
        {
          "Language Name": "",
          "Proficiency Level": "",
          "Certification / Qualification": "",
        },
      ],
      ...(defaultValues?.("Personal Information") || {}),
    };
    console.log("PersonalDetailsForm - Final form values after spread:", formValues);
  }, [defaultValues, defaultDegreeTitles]);

  const languages = watch("languages") || [
    {
      "Language Name": "",
      "Proficiency Level": "",
      "Certification / Qualification": "",
    },
  ];

  // Validate that at least one language has a name
  const validateLanguages = () => {
    return languages.some((lang: any) => lang["Language Name"]?.trim());
  };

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
    // Prevent removing the first language if it's the only one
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
      // Validate languages before submission
      if (!validateLanguages()) {
        // Prevent form submission and show error message
        setIsNextClick(false);
        return;
      }
      setIsNextClick(false);
      handleSubmit((data) => onSubmit(data, "Personal Information"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick, languages]);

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
          {/* Name Fields */}
          <CustomInput
            type="text"
            label="First Name"
            placeholder="Enter First Name"
            register={register}
            name="First Name"
            error={errors["First Name"]}
            required
            validation={{ required: "First name is required" }}
          />

          <CustomInput
            type="text"
            label="Middle Name"
            placeholder="Enter Middle Name (Optional)"
            register={register}
            name="Middle Name"
            error={errors["Middle Name"]}
          />

          <CustomInput
            type="text"
            label="Last Name"
            placeholder="Enter Last Name"
            register={register}
            name="Last Name"
            error={errors["Last Name"]}
            required
            validation={{ required: "Last name is required" }}
          />

          {/* Degree Title Dropdown */}
          <Controller
            name="Degree Title"
            control={control}
            rules={{ required: "Degree title is required" }}
            render={({ field }) => {
              // Get current values from form data
              const currentValues = field.value ? (Array.isArray(field.value) ? field.value : [field.value]) : [];
              
              // Create options from current values and predefined options
              const allOptions = getAllDegreeOptions(currentValues, degreeTitleOptions);
              
              // Get selected options for multi-select
              const selectedOptions = allOptions.filter(option => 
                currentValues.includes(option.value)
              );
              
              return (
                <CustomSelect
                  label="Degree Title"
                  options={allOptions}
                  value={selectedOptions}
                  onChange={(selectedOptions) => {
                    const values = selectedOptions ? 
                      (Array.isArray(selectedOptions) ? selectedOptions.map(opt => opt.value) : [selectedOptions.value]) : 
                      [];
                    field.onChange(values);
                  }}
                  placeholder={isLoadingCredentials ? "Loading degree titles..." : "Select degree titles (e.g., BS, DC, DDS) or type to add custom titles"}
                  isMulti
                  isClearable
                  isSearchable
                  required
                  error={String(errors["Degree Title"]?.message || "")}
                />
              );
            }}
          />

          {/* Certifications */}
          <CustomInput
            label="Certifications"
            name="Certifications"
            type="text"
            placeholder="e.g., Board Certified, Licensed, etc."
            register={register}
            error={errors["Certifications"]}
            required
            validation={{ required: "Certifications are required" }}
          />

          {/* Business Information */}
          <CustomInput
            label="Business Number"
            name="Business Number"
            type="tel"
            placeholder="Enter Business Phone Number"
            register={register}
            error={errors["Business Number"]}
            validation={{ required: "Business number is required" }}
            required
          />

          <CustomInput
            label="Business Email Address"
            name="Business Email Address"
            type="email"
            placeholder="Enter Business Email"
            register={register}
            validation={{
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Please enter a valid email address",
              },
              required: "Business email address is required"
            }}
            error={errors["Business Email Address"]}
            required
          />
        </div>

        {/* Languages Section */}
        <div className={styles.languagesSection}>
          <div className={styles.languagesHeader}>
            <h3>Languages <span className={styles.required}>*</span></h3>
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
          <div style={{ 
            fontSize: '0.875rem', 
            color: '#6c757d', 
            marginBottom: '1rem',
            fontStyle: 'italic'
          }}>
            💡 At least one language is required. You can add additional languages as needed.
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
                        placeholder="Enter language name"
                        register={register}
                        required={index === 0}
                        validation={index === 0 ? { 
                          required: "At least one language is required"
                        } : {}}
                      />
                      {/* <div className={styles.formGroup}>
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
                      </div> */}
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
                    {/* <div className={styles.languageRow}>
                      <CustomInput
                        label="Certification / Qualification"
                        name={`languages.${index}."Certification / Qualification"`}
                        placeholder="Enter text"
                        register={register}
                      />
                    </div> */}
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
              {languages.length === 1 && (
                <div style={{ 
                  fontSize: '0.75rem', 
                  color: '#6c757d', 
                  marginTop: '0.5rem',
                  textAlign: 'center',
                  fontStyle: 'italic'
                }}>
                  ℹ️ At least one language is required. Add more languages to enable removal.
                </div>
              )}
              {!validateLanguages() && (
                <div style={{ 
                  color: '#dc3545', 
                  fontSize: '0.875rem', 
                  marginTop: '0.5rem',
                  textAlign: 'center',
                  padding: '0.5rem',
                  backgroundColor: '#f8d7da',
                  border: '1px solid #f5c6cb',
                  borderRadius: '0.25rem'
                }}>
                  ⚠️ At least one language is required. Please enter a language name to continue.
                </div>
              )}
            </>
          )}
        </div>
      </form>
    </div>
  );
}
