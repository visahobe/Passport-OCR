import React from "react";
import { PassportData, ChecklistItem } from "../types";

interface VisaChecklistPDFProps {
  passportData: PassportData;
  employeeChecklist: ChecklistItem[];
  employerChecklist: ChecklistItem[];
}

export const VisaChecklistPDF: React.FC<VisaChecklistPDFProps> = ({
  passportData,
  employeeChecklist,
  employerChecklist,
}) => {
  return (
    <div
      id="printable-visa-checklist"
      className="flex flex-col gap-6 bg-slate-900 select-none print:bg-white print:gap-0"
    >
      {/* ==================== PAGE 1 ==================== */}
      <div
        className="mx-auto bg-white text-gray-800 relative flex flex-col font-sans overflow-hidden border border-gray-300 shadow-2xl print:border-none print:shadow-none"
        style={{
          width: "210mm",
          height: "297mm",
          boxSizing: "border-box",
          padding: "15mm 15mm 12mm 15mm",
          pageBreakAfter: "always",
        }}
      >
        {/* Header Graphics banner */}
        <div className="relative h-28 w-full flex-shrink-0">
          {/* Top Left Accents */}
          <div className="absolute top-0 left-0 w-28 h-28 overflow-hidden">
            <div
              className="absolute -top-14 -left-14 w-28 h-28 rotate-45 transform origin-center"
              style={{ backgroundColor: "#c53030" }}
            ></div>
            <div
              className="absolute top-0 -left-8 w-36 h-14 rotate-[-15deg] transform origin-top-left -z-10"
              style={{ backgroundColor: "#1a365d" }}
            ></div>
          </div>

          {/* Skyline Graphic (Right) */}
          <div className="absolute top-2 right-4 w-40 opacity-20">
            <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10,60 L10,40 L20,40 L20,25 L35,25 L35,15 L45,15 L45,5 L55,5 L55,30 L70,30 L70,10 L80,10 L80,35 L95,35 L95,20 L110,20 L110,45 L125,45 L125,25 L140,25 L140,40 L155,40 L155,15 L170,15 L170,35 L185,35 L185,25 L195,25 L195,60 Z"
                fill="#1a365d"
                opacity="0.6"
              />
              <path
                d="M25,60 L25,45 L35,45 L35,35 L50,35 L50,25 L65,25 L65,40 L85,40 L85,20 L100,20 L100,50 L115,50 L115,30 L135,30 L135,45 L150,45 L150,20 L165,20 L165,50 L180,50 L180,35 L190,35 L190,60 Z"
                fill="#4a5568"
                opacity="0.4"
              />
            </svg>
          </div>

          {/* Logo and Text Header */}
          <div className="absolute top-4 left-0 right-0 flex justify-center items-center gap-3 z-10">
            {/* Shield Logo */}
            <div className="relative w-10 h-12 flex items-center justify-center">
              <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-sm">
                <path d="M10,10 L50,0 L90,10 L90,60 C90,90 50,120 50,120 C50,120 10,90 10,60 Z" fill="#1a365d" />
                <path d="M50,0 L90,10 L90,60 C90,90 50,120 50,120 Z" fill="#c53030" />
                <path d="M20,20 L50,12 L80,20 L80,60 C80,85 50,108 50,108 C50,108 20,85 20,60 Z" fill="white" />
              </svg>
              <span
                className="absolute font-serif font-bold text-sm tracking-tighter"
                style={{ color: "#1a365d" }}
              >
                SV
              </span>
            </div>
            {/* Title Text */}
            <div className="flex flex-col justify-center">
              <h1
                className="font-serif font-bold text-2xl leading-none tracking-wide text-center sm:text-left"
                style={{ color: "#1a365d" }}
              >
                SERBIA VISA
              </h1>
              <p className="text-[7px] font-semibold text-gray-500 tracking-[0.2em] mt-0.5 uppercase">
                Global Recruitment & Visa Solutions
              </p>
            </div>
          </div>
        </div>

        {/* Document Subtitle */}
        <div className="text-center mb-4 flex-shrink-0">
          <h2 className="font-serif font-bold text-xl tracking-wider mb-0.5" style={{ color: "#1a365d" }}>
            SERBIA WORK VISA Checklist
          </h2>
          <h3 className="text-[9px] text-gray-500 tracking-[0.12em] font-medium uppercase">
            PART 1: CANDIDATE DOSSIER & PERSONAL DOCUMENTS
          </h3>
        </div>

        {/* Section: Employee Profile */}
        <section className="mb-4 flex-shrink-0">
          <div className="flex justify-between items-end border-b-2 mb-2.5" style={{ borderColor: "#1a365d" }}>
            <div
              className="text-white px-3.5 py-1 rounded-t-md text-[9px] font-bold tracking-wide uppercase"
              style={{ backgroundColor: "#1a365d" }}
            >
              Candidate Biographical Profile
            </div>
            <div
              className="text-white px-3.5 py-1 rounded-t-md text-[9px] font-bold tracking-wide uppercase"
              style={{ backgroundColor: "#c53030" }}
            >
              Candidate ID: {passportData.employeeId}
            </div>
          </div>

          <div className="flex gap-4">
            {/* Clean Portrait photo placeholder box containing ONLY TEXT */}
            <div className="w-24 h-32 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center p-2 bg-gray-50 text-center select-none flex-shrink-0">
              <span className="text-[16px] mb-1">👤</span>
              <span className="text-[7.5px] font-bold text-gray-500 uppercase leading-snug">
                PASSPORT PHOTO
              </span>
              <span className="text-[6px] text-gray-400 mt-1">
                35mm x 45mm<br />White Background
              </span>
            </div>

            {/* Details Grid */}
            <div className="flex-grow grid grid-cols-2 gap-x-4 gap-y-1 text-[8.5px] content-start">
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>👤</span> Full Name:
                </div>
                <div className="font-bold text-black uppercase truncate">{passportData.fullName}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📖</span> Prev. Passport:
                </div>
                <div className="font-bold text-black uppercase">{passportData.previousPassport || "N/A"}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>🆔</span> Passport No:
                </div>
                <div className="font-bold text-black uppercase">{passportData.passportNumber}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📅</span> Date of Issue:
                </div>
                <div className="font-bold text-black">{passportData.dateOfIssue}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>🌐</span> Nationality:
                </div>
                <div className="font-bold text-black">{passportData.nationality}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📅</span> Date of Expiry:
                </div>
                <div className="font-bold text-black">{passportData.dateOfExpiry}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📇</span> Personal / NID:
                </div>
                <div className="font-bold text-black">{passportData.personalNo || "N/A"}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📍</span> Place of Issue:
                </div>
                <div className="font-bold text-black uppercase">{passportData.placeOfIssue}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📅</span> Date of Birth:
                </div>
                <div className="font-bold text-black">{passportData.dateOfBirth}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📞</span> Mobile Phone:
                </div>
                <div className="font-bold text-black">{passportData.phone}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>📍</span> Place of Birth:
                </div>
                <div className="font-bold text-black uppercase">{passportData.placeOfBirth}</div>
              </div>
              <div className="flex border-b border-gray-100 pb-0.5">
                <div className="w-24 font-semibold text-gray-500 flex items-center gap-1">
                  <span>⚥</span> Sex/Gender:
                </div>
                <div className="font-bold text-black uppercase">{passportData.sex}</div>
              </div>

              <div className="flex border-b border-gray-100 pb-0.5 col-span-2 items-start mt-1">
                <div className="w-24 font-semibold text-gray-500 flex items-start gap-1 pt-0.5">
                  <span>🏠</span> Address:
                </div>
                <div className="font-bold text-black leading-tight text-[7.5px] flex-grow uppercase">
                  {passportData.permanentAddress || "N/A"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Employee Document Checklist */}
        <section className="flex-grow">
          <div
            className="text-white px-3 py-1 rounded-t-md text-[9px] font-bold tracking-wide uppercase inline-block"
            style={{ backgroundColor: "#1a365d" }}
          >
            Employee Document Requirements Checklist
          </div>
          <table className="w-full border-collapse text-[8.5px] border border-gray-200">
            <thead>
              <tr style={{ backgroundColor: "#e6f0fa" }}>
                <th className="border border-gray-200 p-1 text-center font-bold text-gray-800" style={{ width: "5%" }}>No.</th>
                <th className="border border-gray-200 p-1.5 text-left font-bold text-gray-800" style={{ width: "55%" }}>Document Name</th>
                <th className="border border-gray-200 p-1.5 text-left font-bold text-gray-800" style={{ width: "30%" }}>Remarks</th>
                <th className="border border-gray-200 p-1 text-center font-bold text-gray-800" style={{ width: "10%" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {employeeChecklist.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 1 ? "bg-gray-50/50" : "bg-white"}>
                  <td className="border border-gray-200 p-1 text-center font-mono text-gray-400">{item.id}</td>
                  <td className="border border-gray-200 p-1.5 text-gray-800 font-medium">{item.name}</td>
                  <td className="border border-gray-200 p-1.5 text-gray-600 font-normal">{item.remarks}</td>
                  <td className="border border-gray-200 p-1 text-center">
                    <div
                      className={`w-4 h-4 border rounded-sm mx-auto flex items-center justify-center ${
                        item.checked
                          ? "bg-emerald-500 border-emerald-600 text-white font-bold"
                          : "bg-white border-gray-400"
                      }`}
                    >
                      {item.checked && (
                        <svg
                          className="w-2.5 h-2.5 stroke-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Page 1 Footer */}
        <div className="flex justify-between items-center border-t border-gray-200 pt-2 text-[8px] text-gray-400 flex-shrink-0 mt-2">
          <span>SERBIA GLOBAL VISA RECRUITMENT SOLUTIONS</span>
          <span className="font-bold text-gray-500">PAGE 1 of 2</span>
        </div>
      </div>

      {/* ==================== PAGE 2 ==================== */}
      <div
        className="mx-auto bg-white text-gray-800 relative flex flex-col font-sans overflow-hidden border border-gray-300 shadow-2xl print:border-none print:shadow-none"
        style={{
          width: "210mm",
          height: "297mm",
          boxSizing: "border-box",
          padding: "15mm 15mm 12mm 15mm",
        }}
      >
        {/* Page 2 Mini Header */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-2 mb-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-base">🏢</span>
            <div className="text-left">
              <h3 className="font-serif font-bold text-xs text-slate-800 tracking-wide uppercase">
                SERBIA GLOBAL VISA AGENCY
              </h3>
              <p className="text-[6.5px] text-gray-400 uppercase tracking-widest">
                Belgrade Headquarters
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[8px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded uppercase">
              Part 2: Corporate File
            </span>
          </div>
        </div>

        {/* Section: Employer / Serbian Company Documents */}
        <section className="mb-4 flex-shrink-0">
          <div
            className="text-white px-3 py-1 rounded-t-md text-[9px] font-bold tracking-wide uppercase inline-block"
            style={{ backgroundColor: "#c53030" }}
          >
            Employer / Serbian Corporate Document Registry
          </div>
          <table className="w-full border-collapse text-[8.5px] border border-gray-200">
            <thead>
              <tr style={{ backgroundColor: "#fbe9e9" }}>
                <th className="border border-gray-200 p-1 text-center font-bold text-gray-800" style={{ width: "5%" }}>No.</th>
                <th className="border border-gray-200 p-1.5 text-left font-bold text-gray-800" style={{ width: "55%" }}>Document Name</th>
                <th className="border border-gray-200 p-1.5 text-left font-bold text-gray-800" style={{ width: "30%" }}>Remarks</th>
                <th className="border border-gray-200 p-1 text-center font-bold text-gray-800" style={{ width: "10%" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {employerChecklist.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 1 ? "bg-gray-50/50" : "bg-white"}>
                  <td className="border border-gray-200 p-1 text-center font-mono text-gray-400">{item.id}</td>
                  <td className="border border-gray-200 p-1.5 text-gray-800 font-medium">{item.name}</td>
                  <td className="border border-gray-200 p-1.5 text-gray-600 font-normal">{item.remarks}</td>
                  <td className="border border-gray-200 p-1 text-center">
                    <div
                      className={`w-4 h-4 border rounded-sm mx-auto flex items-center justify-center ${
                        item.checked
                          ? "bg-rose-500 border-rose-600 text-white font-bold"
                          : "bg-white border-gray-400"
                      }`}
                    >
                      {item.checked && (
                        <svg
                          className="w-2.5 h-2.5 stroke-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Section: After Work Permit - Next Steps in Serbia */}
        <section className="mb-4 flex-shrink-0">
          <div
            className="text-white px-3 py-1 rounded-t-md text-[9px] font-bold tracking-wide uppercase inline-block mb-1.5"
            style={{ backgroundColor: "#1a365d" }}
          >
            After Work Permit – Standard Steps in Republic of Serbia
          </div>

          <div className="relative pt-1 px-1">
            {/* Horizontal Line connector */}
            <div
              className="absolute left-[5%] right-[5%] h-[1px] z-0"
              style={{ backgroundColor: "#d1d5db", top: "13px" }}
            ></div>

            <div className="flex justify-between relative z-10">
              {[
                { step: 1, title: "Work\nPermit", icon: "📄" },
                { step: 2, title: "Visa D\nApply", icon: "🛂" },
                { step: 3, title: "Enter\nSerbia", icon: "✈️" },
                { step: 4, title: "TRP\nReg.", icon: "🪪" },
                { step: 5, title: "Health\nIns.", icon: "🏥" },
                { step: 6, title: "Police\nReg.", icon: "👮" },
                { step: 7, title: "Tax PIB\nNo.", icon: "🧾" },
                { step: 8, title: "Bank\nAcc.", icon: "🏦" },
                { step: 9, title: "Social\nSec.", icon: "👥" },
                { step: 10, title: "Work\nStart", icon: "💼" },
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center w-12 gap-1">
                  {/* Circle number */}
                  <div
                    className="w-4.5 h-4.5 rounded-full text-[8.5px] font-bold flex items-center justify-center border border-white shadow-sm"
                    style={{ backgroundColor: "#1a365d", color: "white" }}
                  >
                    {s.step}
                  </div>
                  {/* Symbol */}
                  <span className="text-[10px] h-3.5 flex items-center">{s.icon}</span>
                  {/* Label */}
                  <div className="text-[6px] text-center font-bold leading-tight text-gray-600 whitespace-pre-line">
                    {s.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Important Notes & QR code Info Block */}
        <section className="bg-gray-50 rounded-md p-3.5 flex justify-between items-center border border-gray-200 flex-grow mb-4">
          <div className="w-[78%]">
            <h4 className="font-bold text-gray-800 text-[9.5px] mb-1">Important Processing & Medical Guidelines:</h4>
            <ul className="text-[7.5px] text-gray-600 space-y-1 pl-3.5 list-disc marker:text-black leading-relaxed">
              <li>All document files must be high-resolution color scans, straight alignment, and valid for more than 6 months.</li>
              <li>Foreign certificates (Bangladesh Police clearance, birth registry) must be properly apostilled or translated into Serbian.</li>
              <li>Medical health coverage is mandatory for initial visa D stamp as well as Temporary Residence card enrollment.</li>
              <li>White card registration (Polijska Prijava) is required at local municipality within 24 hours of flight landing in Belgrade.</li>
            </ul>
          </div>
          <div className="w-[22%] flex flex-col items-end justify-center gap-1">
            {/* QR Code Placeholder */}
            <div className="w-11 h-11 bg-white p-1 rounded border border-gray-300">
              <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="10" y="10" width="15" height="15" fill="currentColor" />
                <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="75" y="10" width="15" height="15" fill="currentColor" />
                <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="10" y="75" width="15" height="15" fill="currentColor" />
                <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                <rect x="70" y="70" width="10" height="10" fill="currentColor" />
                <rect x="85" y="85" width="10" height="10" fill="currentColor" />
                <rect x="35" y="15" width="15" height="10" fill="currentColor" />
                <rect x="15" y="40" width="10" height="20" fill="currentColor" />
                <rect x="50" y="70" width="15" height="15" fill="currentColor" />
              </svg>
            </div>
            <div className="text-[6px] text-gray-500 text-right leading-tight font-semibold">
              Scan for official<br />Serbian Portals
            </div>
          </div>
        </section>

        {/* Footer info banner */}
        <footer
          className="text-white px-6 py-2.5 w-full text-[7.5px] flex-shrink-0 rounded"
          style={{ backgroundColor: "#1a365d" }}
        >
          <div className="flex justify-between items-center">
            {/* Phones */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span>📞</span>
                <span>Belgrade Hotline: +381 60 123 4567</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>💬</span>
                <span>Dhaka Hotline: +880 1728 703793</span>
              </div>
            </div>
            {/* Email */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span>✉️</span>
                <span>info@serbiavisaagency.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>✉️</span>
                <span>support@serbiavisaagency.com</span>
              </div>
            </div>
            {/* Web */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span>🌐</span>
                <span>www.serbiavisaagency.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>📍</span>
                <span>Knez Mihailova 12, Belgrade</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Page 2 Indicator */}
        <div className="flex justify-between items-center border-t border-gray-200 pt-2 mt-2 text-[8px] text-gray-400 flex-shrink-0">
          <span>REPUBLIC OF SERBIA MINISTRY OF FOREIGN AFFAIRS GUIDANCE</span>
          <span className="font-bold text-gray-500">PAGE 2 of 2</span>
        </div>
      </div>
    </div>
  );
};
