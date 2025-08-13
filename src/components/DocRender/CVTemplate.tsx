import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Image } from '@react-pdf/renderer';
import logo from './logo.png';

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

interface CVTemplateProps {
  data: Partial<CVData>;
}

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    paddingTop: 20,
    paddingLeft: 30,
    paddingRight: 30,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 80,
    marginBottom: 10,
  },
  companyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 15,
  },
  title: {
    fontSize: 14,
    marginBottom: 10,
    textAlign: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
  },
  dividerCircle: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#000',
  },
  contactInfoContainer: {
    marginBottom: 5,
    alignItems: 'center',
  },
  contactAddress: {
    fontSize: 9,
    textAlign: 'center',
    marginBottom: 5,
  },
  contactDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  contactDetail: {
    marginHorizontal: 10,
    fontSize: 9,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  sectionContent: {
    marginBottom: 10,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 3,
    fontSize: 10,
  },
  dateColumn: {
    width: 80,
    marginRight: 10,
  },
  contentColumn: {
    flex: 1,
  },
  bold: {
    fontWeight: 'bold',
  },
  affiliationItem: {
    marginBottom: 5,
    fontSize: 10,
  },
  publicationItem: {
    marginBottom: 12,
    fontSize: 10,
    lineHeight: 1.3,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 0,
  },
  publicationNumber: {
    fontWeight: 'bold',
    marginRight: 5,
    marginLeft: 20,
    minWidth: 15,
    textAlign: 'left',
  },
  publicationText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 1.3,
  },
  trialSection: {
    marginBottom: 15,
  },
  trialTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  trialItem: {
    marginBottom: 12,
    fontSize: 10,
    lineHeight: 1.3,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 0,
  },
  trialNumber: {
    fontWeight: 'bold',
    marginRight: 5,
    marginLeft: 20,
    minWidth: 15,
    textAlign: 'left',
  },
  trialText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 1.3,
  },
  signatureSection: {
    marginTop: 40,
    alignItems: 'flex-end',
    paddingRight: 20,
  },
  signedByText: {
    fontSize: 10,
    marginBottom: 5,
  },
  signatureContainer: {
    borderWidth: 2,
    borderColor: '#4A90E2',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    width: 350,
    alignItems: 'center',
    position: 'relative',
    height: 80,
    // backgroundColor: '#f8fbff', // Very light blue background to simulate gradient effect
  },
  signatureTopBracket: {
    position: 'absolute',
    top: -8,
    left: 15,
    backgroundColor: '#fff',
    paddingHorizontal: 5,
    fontSize: 10,
    color: '#333',
    width: 400,
    height: 150,
  },
  signatureBottomBracket: {
    position: 'absolute',
    bottom: -8,
    left: 15,
    backgroundColor: '#fff',
    paddingHorizontal: 3,
    fontSize: 8,
    color: '#666',
  },
  signatureName: {
    fontSize: 16,
    fontStyle: 'italic',
    marginTop: 10,
    textAlign: 'center',
    width: '100%',
  },
  signatureId: {
    fontSize: 8,
    color: '#666',
  },
  signatureDate: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    width: 300,
    position: 'relative',
  },
  signatureLineText: {
    fontSize: 10,
    textAlign: 'right',
    marginTop: 5,
  },
});

const CVTemplate: React.FC<CVTemplateProps> = ({ data }) => {
  const personalInfo = data["Personal Information"];

  const renderSiteAffiliations = () => {
    return data?.["Flourish Site Affiliations"]
      ?.map((affiliation, index) => (
        <View key={index} style={styles.affiliationItem}>
          <Text>
            {affiliation["CTMS Site Name"] && `${affiliation["CTMS Site Name"]} dba `}
            {affiliation["Site Name"]}, {affiliation["Site Address"]}, {affiliation["City"]}, {affiliation["State"]} {affiliation["Zipcode"]}
          </Text>
        </View>
      )) || [];
  };

  const renderEducation = () => {
    console.log("Rendering education data:", data["Education"]);
    return data?.["Education"]
      ?.map((education, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{education["Start Year"] || ''}-{education["End Year"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>
              {[education["Degree"], education["Unviersity Name"], education["City"], education["State"], education["Country"]]
                .filter(Boolean).join(", ")}
            </Text>
          </View>
        </View>
      )) || [];
  };

  const renderProfessionalExperience = () => {
    return data?.["Professional Experience"]
      ?.map((experience, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{experience["Start Date"] || ''}-{experience["End Date"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>
              {[experience["Job Title"], experience["Organization/Hospital Name"], experience["City"], experience["State"], experience["Country"]]
                .filter(Boolean).join(", ")}
            </Text>
          </View>
        </View>
      )) || [];
  };

  const renderPublications = () => {
    return data["Publications"]
      ?.filter(pub => pub["Description / Summary"]?.trim())
      .map((publication, index) => (
        <View key={index} style={styles.publicationItem}>
          <Text style={styles.publicationNumber}>{index + 1}.</Text>
          <Text style={styles.publicationText}>
            {publication["Description / Summary"]}
          </Text>
        </View>
      )) || [];
  };

  const renderClinicalTrials = () => {
    const trials = data["Clinical Research Trials Conducted"];
    if (!trials || typeof trials !== 'object') return [];

    return Object.entries(trials).map(([indication, trialList]) => {
      console.log(`Rendering trials for indication: ${indication}`, trialList);
      if (!Array.isArray(trialList) || trialList.length === 0 || 
          (trialList.length === 1 && !trialList[0])) return null;
      return (
        <View key={indication} style={styles.trialSection}>
          <Text style={styles.trialTitle}>{indication}</Text>
          {trialList
            .map((trial, index) => (
              <View key={index} style={styles.trialItem}>
                <Text style={styles.trialNumber}>{index + 1}.</Text>
                <Text style={styles.trialText}>
                  {typeof trial === 'string' ? trial : trial['Trial Title']}
                </Text>
              </View>
            ))}
        </View>
      );
    }).filter(Boolean);
  };

  const renderLicenses = () => {
    return data["License"]
      ?.filter(license => license["License Type"] || license["License Number"])
      .map((license, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{license["Issue Date"] || ''}-{license["Exiry Date"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>
              {[license["License Name"], license["License Number"]]
                .filter(Boolean).join(", ")}
            </Text>
          </View>
        </View>
      )) || [];
  };

  const renderCertifications = () => {
    return data?.["Certifications"]
      ?.map((certification, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{certification["Issue Date"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>
              {[certification["Certificate Title"], certification["Issuing Organization"]]
                .filter(Boolean).join(", ")}
            </Text>
          </View>
        </View>
      )) || [];
  };

  const renderAwards = () => {
    return data?.["Achievements or Awards"]
      ?.map((award, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{award["Date Awarded / Achieved(Year)"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>{award["Award / Achievement Name"] || award["Awarding Organization/Institution"]}</Text>
          </View>
        </View>
      )) || [];
  };

  const renderResearchAffiliations = () => {
    return data?.["Research Affiliations"]
      ?.map((affiliation, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{affiliation["Start Date"] || ''} - {affiliation["End Date"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>{[affiliation["Position / Role"], affiliation["Institution Name"]].filter(Boolean).join(", ")}</Text>
          </View>
        </View>
      )) || [];
  };

  const renderTraining = () => {
    return data?.["Training"]
      ?.map((training, index) => (
        <View key={index} style={styles.listItem}>
          <View style={styles.dateColumn}>
            <Text>{training["Duration / Dates"] || ''}</Text>
          </View>
          <View style={styles.contentColumn}>
            <Text>{training["Training Program / Course Name"] || training["Institution / Provider"]}</Text>
          </View>
        </View>
      )) || [];
  };

  const renderHospitalAffiliations = () => {
    return data?.["Hospital Affiliations"]
      ?.map((affiliation, index) => (
        <View key={index} style={styles.affiliationItem}>
          <Text>
            {affiliation["Hospital Name"]}, {affiliation["Contact Details"]}
          </Text>
        </View>
      )) || [];
  };


  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image src={logo} style={styles.logo} />
        </View>

        {/* CV Title */}
        <Text style={styles.title}>Curriculum Vitae</Text>

        {/* Name and Credentials */}
        <Text style={styles.name}>
          {personalInfo?.["Full Name"]}, {personalInfo?.["Credentials"]}
        </Text>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerCircle} />
          <View style={styles.dividerLine} />
          <View style={styles.dividerCircle} />
        </View>

        {/* Contact Information */}
        <View style={styles.contactInfoContainer}>
          <Text style={styles.contactAddress}>
            {personalInfo?.["Address"]}, {personalInfo?.["City"]}, {personalInfo?.["State"]} {personalInfo?.["Zipcode"]}
          </Text>
          <View style={styles.contactDetailsRow}>
            <Text style={styles.contactDetail}>
              Tel: {personalInfo?.["Contact Number"]}
            </Text>
            <Text style={styles.contactDetail}>
              E-Mail: {personalInfo?.["Email Address"]}
            </Text>
          </View>
        </View>

        {/* Flourish Site Affiliations */}
        <Text style={styles.sectionTitle}>FLOURISH SITE AFFILIATIONS</Text>
        <View style={styles.sectionContent}>
          {renderSiteAffiliations()}
        </View>

        {/* Education */}
        <Text style={styles.sectionTitle}>EDUCATION</Text>
        <View style={styles.sectionContent}>
          {renderEducation()}
        </View>

        {/* Licenses */}
        <Text style={styles.sectionTitle}>LICENSE(S)</Text>
        <View style={styles.sectionContent}>
          {renderLicenses()}
        </View>

        {/* Certifications */}
        <Text style={styles.sectionTitle}>CERTIFICATION(S)</Text>
        <View style={styles.sectionContent}>
          {renderCertifications()}
        </View>

        {/* Professional Experience */}
        <Text style={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</Text>
        <View style={styles.sectionContent}>
          {renderProfessionalExperience()}
        </View>

         {/* Professional Memberships */}
        <Text style={styles.sectionTitle}>PROFESSIONAL ACTIVE MEMBERSHIPS</Text>
        <View style={styles.sectionContent}>
          <Text style={{ fontSize: 10 }}>
            {data["Professional Active Memberships"] || "No memberships listed"}
          </Text>
        </View>

         {/* Awards */}
        <Text style={styles.sectionTitle}>ACHIEVEMENT(S) AND/OR AWARD(S)</Text>
        <View style={styles.sectionContent}>
          {renderAwards()}
        </View>

         {/* Hospital Affiliations */}
        <Text style={styles.sectionTitle}>HOSPITAL AFFILIATIONS</Text>
        <View style={styles.sectionContent}>
          {renderHospitalAffiliations()}
        </View>


        {/* Research Affiliations */}
        <Text style={styles.sectionTitle}>RESEARCH AFFILIATIONS</Text>
        <View style={styles.sectionContent}>
          {renderResearchAffiliations()}
        </View>

         {/* Training */}
        <Text style={styles.sectionTitle}>TRAINING</Text>
        <View style={styles.sectionContent}>
          {renderTraining()}
        </View>

        {/* Additional Skills / Languages */}
        <Text style={styles.sectionTitle}>ADDITIONAL SKILLS</Text>
        <View style={styles.sectionContent}>
          {data["Languages"]
            ?.filter(lang => lang["Language"])
            .map((language, index) => (
              <Text key={index} style={{ fontSize: 9 }}>
                {language["Language"]}{language["Proficiency Level"] ? ` - ${language["Proficiency Level"]}` : ''}
              </Text>
            )) || [<Text key="no-languages" style={{ fontSize: 9 }}>Bilingual in English and Haitian-Creole</Text>]}
        </View>

        {/* Publications */}
        <Text style={styles.sectionTitle}>PUBLICATIONS/PRESENTATIONS</Text>
        <View style={styles.sectionContent}>
          {renderPublications()}
        </View>


        {/* Clinical Research Trials */}
        <Text style={styles.sectionTitle}>CLINICAL RESEARCH TRIALS CONDUCTED:</Text>
        <View style={styles.sectionContent}>
          {renderClinicalTrials()}
        </View>

        {/* Signature Section */}
        <View style={styles.signatureSection}>
          <View style={styles.signatureContainer}>
            <Text style={styles.signatureTopBracket}>Signed by:</Text>
            <Text style={styles.signatureName}>Kimsky Denis, MD, MPH, MBA, FACS</Text>
            <Text style={styles.signatureBottomBracket}>2ED976A66D224E0...</Text>
          </View>
          <Text style={styles.signatureDate}>16-Jan-2025</Text>
          <View style={styles.signatureLine} />
          <Text style={styles.signatureLineText}>Signature and Date</Text>
        </View>
      </Page>
    </Document>
  );
};

export default CVTemplate;
