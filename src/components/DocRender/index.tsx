import React, { useEffect, useRef } from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import CVTemplate from './CVTemplate';
import testPayload from './test_payload 1.json';

import CVTemplateHTML from './CVTemplateHTML';

interface DocumentViewerProps {
  isDownload?: boolean;
  setDownload?: (val: boolean) => void; 
  cvData?: typeof testPayload.content.response;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ 
  isDownload,
  setDownload,
  cvData = testPayload.content.response
}) => {
  const downloadLinkRef = useRef<any>(null);

  useEffect(() => {
    if(isDownload && setDownload) {
      setDownload(false);
      if (downloadLinkRef.current && downloadLinkRef.current.querySelector('a')) {
        downloadLinkRef.current.querySelector('a').click();
      }
    }
  }, [isDownload, setDownload])

  const generateFileName = () => {
    const personalInfo = cvData["Personal Information"];
    const name = personalInfo?.["Full Name"]?.replace(/\s+/g, '_') || 'CV';
    const date = new Date().toISOString().split('T')[0];
    return `${name}_CV_${date}.pdf`;
  };

  return (
    <div 
      className="document-viewer-container"
      style={{ 
        width: "100%", 
        height: "100%", 
        minHeight: "500px",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Hidden Download Link for programmatic download */}
      <div ref={downloadLinkRef} style={{ display: 'none' }}>
        <PDFDownloadLink
          document={<CVTemplate data={cvData} />}
          fileName={generateFileName()}
        >
          {({ blob, url, loading, error }) => 'Download'}
        </PDFDownloadLink>
      </div>

      {/* PDF Viewer */}
       <div 
        // ref={htmlContentRef}
        style={{ 
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          overflow: "auto"
        }}
      >
        <CVTemplateHTML data={cvData} />
      </div>
    </div>
  );
};

export default DocumentViewer;