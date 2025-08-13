import React, { useState, useEffect } from "react";
import { useForm, useFieldArray, SubmitHandler } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";
import { CustomInput, CustomDatePicker } from "../FormGroup";

interface LicenseData {
  licenseName: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  licenseNumber: string;
}

interface CertificationData {
  certificationTitle: string;
  audience: string;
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

  const handleSubmitWrapper: SubmitHandler<FormData> = (data) => {
    onSubmit(data, "Licenses & Certifications");
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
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
          certificationTitle: "",
          audience: "",
        },
      ],
      ...(defaultValues?.("Licenses & Certifications") || {}),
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
      handleSubmit(handleSubmitWrapper)();
    }
  }, [isNextClick, handleSubmit, handleSubmitWrapper, setIsNextClick]);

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
      certificationTitle: "",
      audience: "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Licenses & Certifications</h2>

      <form onSubmit={handleSubmit(handleSubmitWrapper)}>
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

                    <CustomDatePicker
                      name={`licenses.${index}.issueDate`}
                      control={control}
                      validation={{ required: "Issue date is required" }}
                      label="Issue Date"
                      placeholder="Select issue date"
                      required={true}
                      error={errors.licenses?.[index]?.issueDate}
                    />

                    <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                      <label>License Number</label>
                      <CustomInput
                        name={`licenses.${index}.licenseNumber`}
                        register={register}
                        placeholder="Enter text"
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

              <button type="button" className={styles.addButton} onClick={addLicense}>
                + Add Another
              </button>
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
                        name={`certifications.${index}.certificationTitle`}
                        register={register}
                        validation={{ required: "Certification title is required" }}
                        placeholder="Enter text"
                        error={errors.certifications?.[index]?.certificationTitle}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label>Audience <span className={styles.required}>*</span></label>
                      <CustomInput
                        name={`certifications.${index}.audience`}
                        register={register}
                        validation={{ required: "Audience is required" }}
                        placeholder="Enter text"
                        error={errors.certifications?.[index]?.audience}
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
