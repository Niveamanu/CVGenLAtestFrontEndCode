import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';
import './CVTemplateHTML.css';

interface PersonalInfo {
  "Email Address": string;
  "Full Name": string;
  "Credentials": string;
  "Contact Number": string;
  "Address": string;
  "City": string;
  "State": string;
  "Zipcode": string;
  "Country": string;
}

interface SiteAffiliation {
  "Site Name"?: string;
  "CTMS Site Name"?: string;
  "Site Address"?: string;
  "City"?: string;
  "State"?: string;
  "Zipcode"?: string;
  "Country"?: string;
  "Description of Affiliation"?: string;
}

interface Education {
  "Degree"?: string;
  "Unviersity Name"?: string;
  "Location"?: string;
  "Start Year"?: string;
  "End Year"?: string;
  "Country"?: string;
  "City"?: string;
  "State"?: string;
}

interface Experience {
  "Job Title"?: string;
  "Organization/Hospital Name"?: string;
  "City"?: string;
  "State"?: string;
  "Start Date"?: string;
  "End Date"?: string;
  "Country"?: string;
}

interface Publication {
  "Title"?: string;
  "Authors"?: string;
  "Journal"?: string;
  "Date"?: string;
  "Description / Summary"?: string;
}

interface CVData {
  "Personal Information": PersonalInfo;
  "Flourish Site Affiliations": SiteAffiliation[];
  "Hospital Affiliations": any[];
  "Research Affiliations": any[];
  "Education": Education[];
  "License": any[];
  "Certifications": any[];
  "Professional Experience": Experience[];
  "Publications": Publication[];
  "Clinical Research Trials Conducted": any;
  "Achievements or Awards": any[];
  "Training": any[];
  "Languages": any[];
  "Professional Active Memberships": string;
}

interface CVTemplateHTMLProps {
  data: Partial<CVData>;
}

const CVTemplateHTML: React.FC<CVTemplateHTMLProps> = ({ data }) => {
  const navigate = useNavigate();
  const personalInfo = data["Personal Information"];

  // Function to handle section navigation
  const handleSectionClick = (sectionTitle: string) => {
    // Map CV section titles to CVBuilder step titles
    const sectionMapping: { [key: string]: string } = {
      'FLOURISH SITE AFFILIATIONS': 'Flourish Site Affiliations',
      'EDUCATION': 'Education',
      'LICENSE(S)': 'Licenses & Certifications',
      'CERTIFICATION(S)': 'Licenses & Certifications',
      'PROFESSIONAL EXPERIENCE': 'Professional Experience',
      'PROFESSIONAL ACTIVE MEMBERSHIPS': 'Professional Active Memberships',
      'ACHIEVEMENT(S) AND/OR AWARD(S)': 'Achievements or Awards',
      'HOSPITAL AFFILIATIONS': 'Hospital Affiliations',
      'RESEARCH AFFILIATIONS': 'Research Affiliations',
      'TRAINING': 'Training',
      'ADDITIONAL SKILLS': 'Personal Information', // Languages are in Personal Information
      'PUBLICATIONS/PRESENTATIONS': 'Publications',
      'CLINICAL RESEARCH TRIALS CONDUCTED:': 'Clinical Research Trials Conducted'
    };

    const stepTitle = sectionMapping[sectionTitle] || sectionTitle;
    // Normalize the section title for URL parameter
    const normalizedSection = stepTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
    navigate(`/cv-builder?section=${normalizedSection}`);
  };

  const renderSiteAffiliations = () => {
    return data?.["Flourish Site Affiliations"]
      ?.map((affiliation, index) => (
        <div key={index} className="affiliation-item">
          <div className="affiliation-text">
            {affiliation["CTMS Site Name"] && `${affiliation["CTMS Site Name"]} dba `}
            {affiliation["Site Name"]}, {affiliation["Site Address"]}, {affiliation["City"]}, {affiliation["State"]} {affiliation["Zipcode"]}
          </div>
        </div>
      )) || [];
  };

  const renderEducation = () => {
    return data?.["Education"]
      ?.map((education, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{education["Start Year"] || ''}-{education["End Year"] || ''}</span>
          </div>
          <div className="content-column">
            <span>
              {[education["Degree"], education["Unviersity Name"], education["City"], education["State"], education["Country"]]
                .filter(Boolean).join(", ")}
            </span>
          </div>
        </div>
      )) || [];
  };

  const renderProfessionalExperience = () => {
    return data?.["Professional Experience"]
      ?.map((experience, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{experience["Start Date"] || ''}-{experience["End Date"] || ''}</span>
          </div>
          <div className="content-column">
            <span>
              {[experience["Job Title"], experience["Organization/Hospital Name"], experience["City"], experience["State"], experience["Country"]]
                .filter(Boolean).join(", ")}
            </span>
          </div>
        </div>
      )) || [];
  };

  const renderPublications = () => {
    return data["Publications"]
      ?.filter(pub => pub["Description / Summary"]?.trim())
      .map((publication, index) => (
        <div key={index} className="publication-item">
          <span className="publication-number">{index + 1}.</span>
          <span className="publication-text">
            {publication["Description / Summary"]}
          </span>
        </div>
      )) || [];
  };

  const renderClinicalTrials = () => {
    const trials = data["Clinical Research Trials Conducted"];
    if (!trials || typeof trials !== 'object') return [];

    return Object.entries(trials).map(([indication, trialList]) => {
      if (!Array.isArray(trialList) || trialList.length === 0 || 
          (trialList.length === 1 && !trialList[0])) return null;
      return (
        <div key={indication} className="trial-section">
          <div className="trial-title">{indication}</div>
          {trialList
            .map((trial, index) => (
              <div key={index} className="trial-item">
                <span className="trial-number">{index + 1}.</span>
                <span className="trial-text">
                  {typeof trial === 'string' ? trial : trial['Trial Title']}
                </span>
              </div>
            ))}
        </div>
      );
    }).filter(Boolean);
  };

  const renderLicenses = () => {
    return data["License"]
      ?.filter(license => license["License Type"] || license["License Number"])
      .map((license, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{license["Issue Date"] || ''}-{license["Exiry Date"] || ''}</span>
          </div>
          <div className="content-column">
            <span>
              {[license["License Name"], license["License Number"]]
                .filter(Boolean).join(", ")}
            </span>
          </div>
        </div>
      )) || [];
  };

  const renderCertifications = () => {
    return data?.["Certifications"]
      ?.map((certification, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{certification["Issue Date"] || ''}</span>
          </div>
          <div className="content-column">
            <span>
              {[certification["Certificate Title"], certification["Issuing Organization"]]
                .filter(Boolean).join(", ")}
            </span>
          </div>
        </div>
      )) || [];
  };

  const renderAwards = () => {
    return data?.["Achievements or Awards"]
      ?.map((award, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{award["Date Awarded / Achieved(Year)"] || ''}</span>
          </div>
          <div className="content-column">
            <span>{award["Award / Achievement Name"] || award["Awarding Organization/Institution"]}</span>
          </div>
        </div>
      )) || [];
  };

  const renderResearchAffiliations = () => {
    return data?.["Research Affiliations"]
      ?.map((affiliation, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{affiliation["Start Date"] || ''} - {affiliation["End Date"] || ''}</span>
          </div>
          <div className="content-column">
            <span>{[affiliation["Position / Role"], affiliation["Institution Name"]].filter(Boolean).join(", ")}</span>
          </div>
        </div>
      )) || [];
  };

  const renderTraining = () => {
    return data?.["Training"]
      ?.map((training, index) => (
        <div key={index} className="list-item">
          <div className="date-column">
            <span>{training["Duration / Dates"] || ''}</span>
          </div>
          <div className="content-column">
            <span>{training["Training Program / Course Name"] || training["Institution / Provider"]}</span>
          </div>
        </div>
      )) || [];
  };

  const renderHospitalAffiliations = () => {
    return data?.["Hospital Affiliations"]
      ?.map((affiliation, index) => (
        <div key={index} className="affiliation-item">
          <div className="affiliation-text">
            {affiliation["Hospital Name"]}, {affiliation["Contact Details"]}
          </div>
        </div>
      )) || [];
  };

  return (
    <div className="cv-template-html">
      <div className="cv-page">
        {/* Header */}
        <div className="cv-header">
          <img src={logo} alt="Logo" className="cv-logo" />
        </div>

        {/* CV Title */}
        <div className="cv-title">Curriculum Vitae</div>

        {/* Name and Credentials */}
        <div className="cv-name">
          {personalInfo?.["Full Name"]}, {personalInfo?.["Credentials"]}
        </div>

        {/* Divider */}
        <div className="cv-divider">
          <div className="divider-circle"></div>
          <div className="divider-line"></div>
          <div className="divider-circle"></div>
        </div>

        {/* Contact Information */}
        <div className="contact-info-container">
          <div className="contact-address">
            {personalInfo?.["Address"]}, {personalInfo?.["City"]}, {personalInfo?.["State"]} {personalInfo?.["Zipcode"]}
          </div>
          <div className="contact-details-row">
            <span className="contact-detail">
              Tel: {personalInfo?.["Contact Number"]}
            </span>
            <span className="contact-detail">
              E-Mail: {personalInfo?.["Email Address"]}
            </span>
          </div>
        </div>

        {/* Flourish Site Affiliations */}
        <div className="section-title" onClick={() => handleSectionClick('Flourish Site Affiliations')}>
          FLOURISH SITE AFFILIATIONS
        </div>
        <div className="section-content">
          {renderSiteAffiliations()}
        </div>

        {/* Education */}
        <div className="section-title" onClick={() => handleSectionClick('EDUCATION')}>
          EDUCATION
        </div>
        <div className="section-content">
          {renderEducation()}
        </div>

        {/* Licenses */}
        <div className="section-title" onClick={() => handleSectionClick('LICENSE(S)')}>
          LICENSE(S)
        </div>
        <div className="section-content">
          {renderLicenses()}
        </div>

        {/* Certifications */}
        <div className="section-title" onClick={() => handleSectionClick('CERTIFICATION(S)')}>
          CERTIFICATION(S)
        </div>
        <div className="section-content">
          {renderCertifications()}
        </div>

        {/* Professional Experience */}
        <div className="section-title" onClick={() => handleSectionClick('PROFESSIONAL EXPERIENCE')}>
          PROFESSIONAL EXPERIENCE
        </div>
        <div className="section-content">
          {renderProfessionalExperience()}
        </div>

        {/* Professional Memberships */}
        <div className="section-title" onClick={() => handleSectionClick('PROFESSIONAL ACTIVE MEMBERSHIPS')}>
          PROFESSIONAL ACTIVE MEMBERSHIPS
        </div>
        <div className="section-content">
          <div className="membership-text">
            {data["Professional Active Memberships"] || "No memberships listed"}
          </div>
        </div>

        {/* Awards */}
        <div className="section-title" onClick={() => handleSectionClick('ACHIEVEMENT(S) AND/OR AWARD(S)')}>
          ACHIEVEMENT(S) AND/OR AWARD(S)
        </div>
        <div className="section-content">
          {renderAwards()}
        </div>

        {/* Hospital Affiliations */}
        <div className="section-title" onClick={() => handleSectionClick('HOSPITAL AFFILIATIONS')}>
          HOSPITAL AFFILIATIONS
        </div>
        <div className="section-content">
          {renderHospitalAffiliations()}
        </div>

        {/* Research Affiliations */}
        <div className="section-title" onClick={() => handleSectionClick('RESEARCH AFFILIATIONS')}>
          RESEARCH AFFILIATIONS
        </div>
        <div className="section-content">
          {renderResearchAffiliations()}
        </div>

        {/* Training */}
        <div className="section-title" onClick={() => handleSectionClick('TRAINING')}>
          TRAINING
        </div>
        <div className="section-content">
          {renderTraining()}
        </div>

        {/* Additional Skills / Languages */}
        <div className="section-title" onClick={() => handleSectionClick('ADDITIONAL SKILLS')}>
          ADDITIONAL SKILLS
        </div>
        <div className="section-content">
          {data["Languages"]
            ?.filter(lang => lang["Language"])
            .map((language, index) => (
              <div key={index} className="language-item">
                {language["Language"]}{language["Proficiency Level"] ? ` - ${language["Proficiency Level"]}` : ''}
              </div>
            )) || [<div key="no-languages" className="language-item">Bilingual in English and Haitian-Creole</div>]}
        </div>

        {/* Publications */}
        <div className="section-title" onClick={() => handleSectionClick('PUBLICATIONS/PRESENTATIONS')}>
          PUBLICATIONS/PRESENTATIONS
        </div>
        <div className="section-content">
          {renderPublications()}
        </div>

        {/* Clinical Research Trials */}
        <div className="section-title" onClick={() => handleSectionClick('CLINICAL RESEARCH TRIALS CONDUCTED')}>
          CLINICAL RESEARCH TRIALS CONDUCTED
        </div>
        <div className="section-content">
          {renderClinicalTrials()}
        </div>

        {/* Signature Section */}
        <div className="signature-section">
          <div className="signature-container">
            <div className="signature-top-bracket">Signed by:</div>
            <div className="signature-name">Kimsky Denis, MD, MPH, MBA, FACS</div>
            <div className="signature-bottom-bracket">2ED976A66D224E0...</div>
          </div>
          <div className="signature-date">16-Jan-2025</div>
          <div className="signature-line"></div>
          <div className="signature-line-text">Signature and Date</div>
        </div>
      </div>
    </div>
  );
};

export default CVTemplateHTML;
