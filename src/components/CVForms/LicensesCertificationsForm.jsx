import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";

export default function LicensesCertificationsForm({ defaultValues, onSubmit }) {
  const [expandedSections, setExpandedSections] = useState({
    licenses: true,
    certifications: true,
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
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
    },
  });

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

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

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
      
      <form onSubmit={handleSubmit(onSubmit)}>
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
                      <input
                        type="text"
                        placeholder="Enter text"
                        {...register(`licenses.${index}.licenseName`, {
                          required: "License name is required",
                        })}
                        className={errors.licenses?.[index]?.licenseName ? styles.error : ""}
                      />
                      {errors.licenses?.[index]?.licenseName && (
                        <span className={styles.errorText}>
                          {errors.licenses[index].licenseName.message}
                        </span>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label>Issuing Authority <span className={styles.required}>*</span></label>
                      <input
                        type="text"
                        placeholder="Enter text"
                        {...register(`licenses.${index}.issuingAuthority`, {
                          required: "Issuing authority is required",
                        })}
                        className={errors.licenses?.[index]?.issuingAuthority ? styles.error : ""}
                      />
                      {errors.licenses?.[index]?.issuingAuthority && (
                        <span className={styles.errorText}>
                          {errors.licenses[index].issuingAuthority.message}
                        </span>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label>Issue Date <span className={styles.required}>*</span></label>
                      <input
                        type="date"
                        {...register(`licenses.${index}.issueDate`, {
                          required: "Issue date is required",
                        })}
                        className={errors.licenses?.[index]?.issueDate ? styles.error : ""}
                      />
                      {errors.licenses?.[index]?.issueDate && (
                        <span className={styles.errorText}>
                          {errors.licenses[index].issueDate.message}
                        </span>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label>Expiry Date</label>
                      <input
                        type="date"
                        {...register(`licenses.${index}.expiryDate`)}
                      />
                    </div>

                    <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                      <label>License Number</label>
                      <input
                        type="text"
                        placeholder="Enter text"
                        {...register(`licenses.${index}.licenseNumber`)}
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
                      <input
                        type="text"
                        placeholder="Enter text"
                        {...register(`certifications.${index}.certificationTitle`, {
                          required: "Certification title is required",
                        })}
                        className={errors.certifications?.[index]?.certificationTitle ? styles.error : ""}
                      />
                      {errors.certifications?.[index]?.certificationTitle && (
                        <span className={styles.errorText}>
                          {errors.certifications[index].certificationTitle.message}
                        </span>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label>Audience <span className={styles.required}>*</span></label>
                      <input
                        type="text"
                        placeholder="Enter text"
                        {...register(`certifications.${index}.audience`, {
                          required: "Audience is required",
                        })}
                        className={errors.certifications?.[index]?.audience ? styles.error : ""}
                      />
                      {errors.certifications?.[index]?.audience && (
                        <span className={styles.errorText}>
                          {errors.certifications[index].audience.message}
                        </span>
                      )}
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
