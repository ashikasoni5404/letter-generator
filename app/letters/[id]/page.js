"use client";

import React, { useState, useRef ,useEffect} from "react";
import TextEditor from "@/components/Editor";
import letterHead from "../../../public/new-head.jpg";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useParams } from "next/navigation";
import { Download, FileText, Image } from "lucide-react";
export default function Page() {

    // ------------------ LETTER CONTENT TEMPLATES ------------------
const letterTemplates = {
  1: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Offer Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p><strong>To,</strong><br>[Candidate Name]<br>[Address]</p>
    <p><strong>Subject: Employment Offer for the Position of [Position]</strong></p>
    <p>Dear <strong>[Candidate Name]</strong>,</p>
    <p>
      We are pleased to offer you the role of <strong>[Position]</strong> at 
      <strong>[Company Name]</strong>. Your joining date will be 
      <strong>[Joining Date]</strong>, with an annual CTC of 
      <strong>₹[Salary]</strong>.
    </p>
    <p>Your job location will be <strong>[Location]</strong>.</p>
    <p>Thanks & Regards,<br><strong>[Your Name]</strong></p>
  `,

  2: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Appointment Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>Dear <strong>[Candidate Name]</strong>,</p>
    <p>
      We are pleased to appoint you as <strong>[Position]</strong> at 
      <strong>[Company Name]</strong>. Your employment will commence from 
      <strong>[Joining Date]</strong>.
    </p>
    <p>You will be reporting to <strong>[Reporting Manager]</strong>.</p>
    <p>Warm Regards,<br><strong>[Your Name]</strong></p>
  `,

  3: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Experience Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>To whom it may concern,</p>
    <p>
      This is to certify that <strong>[Employee Name]</strong> worked as a 
      <strong>[Position]</strong> at <strong>[Company Name]</strong> from 
      <strong>[Start Date]</strong> to <strong>[End Date]</strong>.
    </p>
    <p>
      During this period, they performed their duties responsibly and contributed 
      positively to the organization.
    </p>
    <p>Regards,<br><strong>[Your Name]</strong></p>
  `,

  4: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Relieving Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>To,<br><strong>[Employee Name]</strong></p>
    <p>
      This is to confirm that <strong>[Employee Name]</strong> served as 
      <strong>[Position]</strong> with <strong>[Company Name]</strong> from 
      <strong>[Start Date]</strong> to <strong>[Last Working Date]</strong>.
    </p>
    <p>
      They have been relieved of their duties effective <strong>[Last Working Date]</strong>.
    </p>
    <p>Best Wishes,<br><strong>[Your Name]</strong></p>
  `,

  5: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Internship Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>Dear <strong>[Intern Name]</strong>,</p>
    <p>
      We are pleased to offer you an internship position as <strong>[Position]</strong> at 
      <strong>[Company Name]</strong> starting from <strong>[Start Date]</strong>.
    </p>
    <p>
      Your internship duration will be <strong>[Duration]</strong>, and you will be assigned 
      tasks related to <strong>[Department]</strong>.
    </p>
    <p>Regards,<br><strong>[Your Name]</strong></p>
  `,

  6: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Promotion Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>Dear <strong>[Employee Name]</strong>,</p>
    <p>
      Congratulations! You are hereby promoted to the position of 
      <strong>[New Position]</strong> effective from <strong>[Effective Date]</strong>.
    </p>
    <p>
      Your new compensation will be <strong>₹[New Salary]</strong>.
    </p>
    <p>Best Regards,<br><strong>[Your Name]</strong></p>
  `,

  7: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Salary Revision Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>Dear <strong>[Employee Name]</strong>,</p>
    <p>
      We are pleased to inform you that your salary has been revised to 
      <strong>₹[Revised Salary]</strong> effective from <strong>[Effective Date]</strong>.
    </p>
    <p>
      This revision reflects your consistent hard work and dedication to the company.
    </p>
    <p>Regards,<br><strong>[Your Name]</strong></p>
  `,

  8: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Warning Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>To,<br><strong>[Employee Name]</strong></p>
    <p>
      This letter serves as an official warning regarding your recent behavior and 
      performance issues related to <strong>[Issue Details]</strong>.
    </p>
    <p>
      You are advised to improve your conduct immediately to avoid further disciplinary action.
    </p>
    <p>Regards,<br><strong>[Your Name]</strong></p>
  `,

  9: `
    <p style="text-align:center;">
      <span style="font-size:18pt;"><strong>Termination Letter</strong></span>
    </p>
    <p><strong>Date: [Date]</strong></p>
    <p>To,<br><strong>[Employee Name]</strong></p>
    <p>
      This is to inform you that your employment with <strong>[Company Name]</strong> is being 
      terminated effective <strong>[Termination Date]</strong> due to 
      <strong>[Reason]</strong>.
    </p>
    <p>
      You are requested to return all company assets before your final working day.
    </p>
    <p>Regards,<br><strong>[Your Name]</strong></p>
  `,
};

    // ------------------ LETTER TYPES ------------------
const letterTypes = [
  { id: 1, name: "Offer Letter" },
  { id: 2, name: "Appointment Letter" },
  { id: 3, name: "Experience Letter" },
  { id: 4, name: "Relieving Letter" },
  { id: 5, name: "Internship Letter" },
  { id: 6, name: "Promotion Letter" },
  { id: 7, name: "Salary Revision Letter" },
  { id: 8, name: "Warning Letter" },
  { id: 9, name: "Termination Letter" },
];
  const { id } = useParams();
  const selectedType = letterTypes.find((l) => l.id == id);

const [content, setContent] = useState("");

useEffect(() => {
  const numId = Number(id);
  if (!numId) return;

  const template = letterTemplates[numId];
  setContent(template || "");
}, [id]);



  const letterRef = useRef();

  const handleEditorChange = (newContent) => {
    setContent(newContent);
  };

  // ---------------- PDF DOWNLOAD ----------------
  const downloadPDF = async () => {
    if (!letterRef.current) return;

    const canvas = await html2canvas(letterRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("letter.pdf");
  };

  // ---------------- IMAGE DOWNLOAD ----------------
  const downloadImage = async () => {
    if (!letterRef.current) return;

    const canvas = await html2canvas(letterRef.current, { scale: 2 });
    const img = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = img;
    link.download = "letter.png";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* HEADER WITH DOWNLOAD BUTTONS */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* LEFT - Title & Info */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl shadow-md">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedType ? selectedType.name : "Letter Editor"}
                </h1>
                <p className="text-sm text-gray-500">Letter ID: #{id}</p>
              </div>
            </div>

            {/* RIGHT - Download Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={downloadPDF}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl 
                bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold shadow-lg 
                hover:shadow-xl hover:from-blue-700 hover:to-blue-800
                transition-all duration-300 active:scale-95"
              >
                <Download className="w-4 h-4 group-hover:animate-bounce" />
                Download PDF
              </button>

              <button
                onClick={downloadImage}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl 
                bg-gradient-to-r from-emerald-600 to-green-700 text-white font-semibold shadow-lg 
                hover:shadow-xl hover:from-emerald-700 hover:to-green-800
                transition-all duration-300 active:scale-95"
              >
                <Image className="w-4 h-4 group-hover:animate-bounce" />
                Download Image
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="flex gap-6 h-[calc(100vh-140px)]">
          
          {/* LEFT SIDE - EDITOR */}
          <div className="w-[35%] flex flex-col">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-6 py-4 border-b border-slate-600">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span className="text-xl">✏️</span>
                  Content Editor
                </h2>
                <p className="text-sm text-slate-300 mt-1">Edit your letter content below</p>
              </div>
<div className="flex-1 overflow-auto">
  {content ? (
    <TextEditor
      key={id} // optional
      id="editor-box"
      value={content}
      onEditorChange={handleEditorChange}
    />
  ) : (
    <p className="text-gray-400 p-4">Loading editor...</p>
  )}
</div>


            </div>
          </div>

          {/* RIGHT SIDE - LIVE PREVIEW */}
          <div className="w-[65%] flex flex-col">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 border-b border-indigo-500">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span className="text-xl">👁️</span>
                  Live Preview
                </h2>
                <p className="text-sm text-blue-100 mt-1">Real-time letter preview</p>
              </div>
              <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-100 to-gray-200 p-8">
                <div
                  ref={letterRef}
                  style={{
                    width: "794px",
                    minHeight: "1123px",
                    margin: "auto",
                    backgroundImage: `url(${letterHead.src})`,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    padding: "180px 80px",
                    fontSize: "16px",
                    backgroundColor: "white",
                  }}
                  className="shadow-2xl rounded-lg"
                >
                  <div dangerouslySetInnerHTML={{ __html: content }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}