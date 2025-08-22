import React, { useState, useEffect } from "react";
import { useForm, useFieldArray, SubmitHandler, Controller } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomInput, CustomDatePicker, CustomSelect } from "../FormGroup";
import { yearOptions } from "../FormGroup/selectOptions";

interface LicenseData {
  licenseName: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  licenseNumber: string;
}

interface CertificationData {
  certificateTitle: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string;
  certificationId: string;
}

interface FormData {
  licenses: LicenseData[];
  certifications: CertificationData[];
}

export default function LicensesCertificationsForm({
  defaultValues,
  onSubmit,
  isNextClick,
  setIsNextClick,
}: IBaseFormProps) {
  const [expandedSections, setExpandedSections] = useState({
    licenses: true,
    certifications: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitWrapper: SubmitHandler<FormData> = (data) => {
    console.log("Form data being submitted:", data);
    try {
      onSubmit(data, "Licenses & Certifications");
    } catch (error) {
      console.error("Error in form submission:", error);
    }
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    defaultValues: {
      licenses: [
        {
          licenseName: "",
          issuingAuthority: "",
          issueDate: "",
          expiryDate: "",
          licenseNumber: "",
        },
      ],
      certifications: [
        {
          certificateTitle: "",
          issuingOrganization: "",
          issueDate: "",
          expiryDate: "",
          certificationId: "",
        },
      ],
      ...(defaultValues?.("Licenses & Certifications") || {}),
    },
    mode: "onChange",
  });

  useEffect(() => {
    const formContent = document.getElementById("cv-form-content");
    if (formContent) {
      formContent.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (isNextClick && !isSubmitting) {
      console.log("Next button clicked, triggering validation...");
      setIsSubmitting(true);
      
      // Trigger validation and handle submission
      trigger()
        .then((isValid) => {
          console.log("Validation result:", isValid);
          if (isValid) {
            console.log("Form is valid, submitting...");
            handleSubmit(handleSubmitWrapper)();
          } else {
            console.log("Form validation failed");
          }
        })
        .catch((error) => {
          console.error("Validation error:", error);
          console.log("Falling back to direct submission...");
          handleSubmit(handleSubmitWrapper)();
        })
        .finally(() => {
          // Always reset states after processing
          setIsNextClick(false);
          setIsSubmitting(false);
        });
    }
  }, [isNextClick, handleSubmit, handleSubmitWrapper, setIsNextClick, trigger, isSubmitting]);

  // Debug: Log errors only when they change and are not empty
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Form validation errors:", errors);
    }
  }, [errors]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const {
    fields: licenseFields,
    append: appendLicense,
    remove: removeLicense,
  } = useFieldArray({
    control,
    name: "licenses",
  });

  const {
    fields: certificationFields,
    append: appendCertification,
    remove: removeCertification,
  } = useFieldArray({
    control,
    name: "certifications",
  });

  const addLicense = () => {
    appendLicense({
      licenseName: "",
      issuingAuthority: "",
      issueDate: "",
      expiryDate: "",
      licenseNumber: "",
    });
  };

  const addCertification = () => {
    appendCertification({
      certificateTitle: "",
      issuingOrganization: "",
      issueDate: "",
      expiryDate: "",
      certificationId: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Licenses & Certifications</h2>

      <form onSubmit={(e) => {
        e.preventDefault();
        console.log("Form submit event triggered");
        // Only submit if next button was clicked
        if (isNextClick) {
          handleSubmit(handleSubmitWrapper)();
        }
      }}>
        {/* Licenses Section */}
        <div className={styles.expandableSection}>
          <div 
            className={styles.sectionHeader}
            onClick={() => toggleSection('licenses')}
          >
            <h3>License</h3>
            <button type="button" className={styles.toggleBtn}>
              {expandedSections.licenses ? '▼' : '▶'}
            </button>
          </div>

          {expandedSections.licenses && (
            <div className={styles.sectionContent}>
              {licenseFields.map((field, index) => (
                <div key={field.id} className={styles.affiliationCard}>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label>License Name <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`licenses.${index}.licenseName`}
                        register={register}
                        validation={{ required: "License name is required" }}
                        placeholder="Enter text"
                        error={errors.licenses?.[index]?.licenseName}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label>Issuing Authority <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`licenses.${index}.issuingAuthority`}
                        register={register}
                        validation={{ required: "Issuing authority is required" }}
                        placeholder="Enter text"
                        error={errors.licenses?.[index]?.issuingAuthority}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <Controller
                        name={`licenses.${index}.issueDate`}
                        control={control}
                        rules={{ required: "Issue year is required" }}
                        render={({ field }) => (
                          <CustomSelect
                            label="Issue Year"
                            options={yearOptions}
                            value={yearOptions.find(option => option.value === field.value) || null}
                            onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                            placeholder="Select year"
                            isClearable
                            required
                            error={(errors.licenses as any)?.[index]?.issueDate?.message || (errors.licenses as any)?.[index]?.issueDate}
                          />
                        )}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <Controller
                        name={`licenses.${index}.expiryDate`}
                        control={control}
                        rules={{ required: "Expiry year is required" }}
                        render={({ field }) => (
                          <CustomSelect
                            label="Expiry Year"
                            options={yearOptions}
                            value={yearOptions.find(option => option.value === field.value) || null}
                            onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                            placeholder="Select year"
                            isClearable
                            required
                            error={(errors.licenses as any)?.[index]?.expiryDate?.message || (errors.licenses as any)?.[index]?.expiryDate}
                          />
                        )}
                      />
                    </div>

                    <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                      <label>License Number <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`licenses.${index}.licenseNumber`}
                        register={register}
                        validation={{ required: "License number is required" }}
                        placeholder="Enter text"
                        error={errors.licenses?.[index]?.licenseNumber}
                        required
                      />
                    </div>
                  </div>

                  {licenseFields.length > 1 && (
                    <button
                      type="button"
                      className={styles.removeCard}
                      onClick={() => removeLicense(index)}
                    >
                      Remove License
                    </button>
                  )}
                </div>
              ))}

              <div className="d-flex justify-content-center align-items-center">
                <button type="button" className={styles.addButton} onClick={addLicense}>
                  + Add Another
                </button>
                
              </div>
            </div>
          )}
        </div>

        {/* Certifications Section */}
        <div className={styles.expandableSection}>
          <div 
            className={styles.sectionHeader}
            onClick={() => toggleSection('certifications')}
          >
            <h3>Certifications</h3>
            <button type="button" className={styles.toggleBtn}>
              {expandedSections.certifications ? '▼' : '▶'}
            </button>
          </div>

          {expandedSections.certifications && (
            <div className={styles.sectionContent}>
              {certificationFields.map((field, index) => (
                <div key={field.id} className={styles.affiliationCard}>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label>Certification Title <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`certifications.${index}.certificateTitle`}
                        register={register}
                        validation={{ required: "Certification title is required" }}
                        placeholder="Enter text"
                        error={errors.certifications?.[index]?.certificateTitle}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label>Issuing Organization <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`certifications.${index}.issuingOrganization`}
                        register={register}
                        validation={{ required: "Issuing organization is required" }}
                        placeholder="Enter text"
                        error={errors.certifications?.[index]?.issuingOrganization}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <CustomInput
                        name={`certifications.${index}.issueDate`}
                        register={register}
                   
                  label={"Issue Year"}
                  required
                  validation={{ required: "Duration is required" }}
                  placeholder="Issue Year"
                  error={(errors.certifications as any)?.[index]?.["issueDate"]}
                />
                    </div>

                    <div className={styles.formGroup}>
                      <Controller
                        name={`certifications.${index}.expiryDate`}
                        control={control}
                        
                        render={({ field }) => (
                          <CustomSelect
                            label="Expiry Year"
                            options={yearOptions}
                            value={yearOptions.find(option => option.value === field.value) || null}
                            onChange={(selectedOption) => field.onChange(selectedOption?.value || "")}
                            placeholder="Select year"
                            isClearable
                             
                            error={(errors.certifications as any)?.[index]?.expiryDate?.message || (errors.certifications as any)?.[index]?.expiryDate}
                          />
                        )}
                      />
                    </div>

                    <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                      <label>Certification ID  </label>
                      <CustomInput
                        name={`certifications.${index}.certificationId`}
                        register={register}
                         
                        placeholder="Enter certification ID"
                         
                         
                      />
                    </div>
                  </div>

                  {certificationFields.length > 1 && (
                    <button
                      type="button"
                      className={styles.removeCard}
                      onClick={() => removeCertification(index)}
                    >
                      Remove Certification
                    </button>
                  )}
                </div>
              ))}

              <button type="button" className={styles.addButton} onClick={addCertification}>
                + Add Another
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
