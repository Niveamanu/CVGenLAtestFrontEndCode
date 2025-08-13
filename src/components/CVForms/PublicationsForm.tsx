import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import styles from "./CVForms.module.scss";
import { IBaseFormProps } from "./types";

export default function PublicationsForm({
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
      publications: [
        {
          "Publication Title": "",
          "Authors": "",
          "Journal / Source": "",
          "Publication Date": "",
          "Volume / Issue / Pages": "",
          "DOI / Link": "",
          "Description / Summary": "",
        },
      ],
      ...(defaultValues?.("Publications") || {}),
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
      handleSubmit((data) => onSubmit(data, "Publications"))();
    }
  }, [isNextClick, handleSubmit, onSubmit, setIsNextClick]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "publications",
  });

  const addPublication = () => {
    append({
      "Publication Title": "",
      "Authors": "",
      "Journal / Source": "",
      "Publication Date": "",
      "Volume / Issue / Pages": "",
      "DOI / Link": "",
      "Description / Summary": "",
    });
  };

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Publications</h2>

      <form>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.affiliationCard}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>
                  Publication Title <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter publication title"
                  {...register(`publications.${index}.Publication Title`, {
                    required: "Publication title is required",
                  })}
                  className={
                    (errors.publications as any)?.[index]?.["Publication Title"] ? styles.error : ""
                  }
                />
                {(errors.publications as any)?.[index]?.["Publication Title"] && (
                  <span className={styles.errorText}>
                    {String((errors.publications as any)[index]["Publication Title"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>
                  Authors <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter authors"
                  {...register(`publications.${index}.Authors`, {
                    required: "Authors are required",
                  })}
                  className={
                    (errors.publications as any)?.[index]?.Authors ? styles.error : ""
                  }
                />
                {(errors.publications as any)?.[index]?.Authors && (
                  <span className={styles.errorText}>
                    {String((errors.publications as any)[index]?.Authors?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>
                  Journal / Source <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter journal or source"
                  {...register(`publications.${index}.Journal / Source`, {
                    required: "Journal/Source is required",
                  })}
                  className={
                    (errors.publications as any)?.[index]?.["Journal / Source"] ? styles.error : ""
                  }
                />
                {(errors.publications as any)?.[index]?.["Journal / Source"] && (
                  <span className={styles.errorText}>
                    {String((errors.publications as any)[index]["Journal / Source"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>
                  Publication Date <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 2023 Dec 1"
                  {...register(`publications.${index}.Publication Date`, {
                    required: "Publication date is required",
                  })}
                  className={
                    (errors.publications as any)?.[index]?.["Publication Date"] ? styles.error : ""
                  }
                />
                {(errors.publications as any)?.[index]?.["Publication Date"] && (
                  <span className={styles.errorText}>
                    {String((errors.publications as any)[index]["Publication Date"]?.message)}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Volume / Issue / Pages</label>
                <input
                  type="text"
                  placeholder="e.g., 208:116-117"
                  {...register(`publications.${index}.Volume / Issue / Pages`)}
                />
              </div>

              <div className={styles.formGroup}>
                <label>DOI / Link</label>
                <input
                  type="text"
                  placeholder="Enter DOI or link"
                  {...register(`publications.${index}.DOI / Link`)}
                />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label>Description / Summary</label>
                <textarea
                  placeholder="Enter description or summary"
                  {...register(`publications.${index}.Description / Summary`)}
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
                Remove Publication
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className={styles.addBtn}
          onClick={addPublication}
        >
          + Add Another Publication
        </button>
      </form>
    </div>
  );
}
