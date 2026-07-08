import { PassportData, ChecklistItem, TimelineStep } from "./types";

export const samplePassports: (PassportData & { sampleTitle: string; imagePlaceholder: string })[] = [
  {
    sampleTitle: "Sample 1: Md Mokshed Ali (Bogura)",
    fullName: "MD MOKSHED ALI",
    passportNumber: "A22562514",
    previousPassport: "A16880270",
    dateOfIssue: "09 Jun 2026",
    dateOfExpiry: "08 Jun 2036",
    nationality: "Bangladeshi",
    personalNo: "8278864395",
    placeOfIssue: "DIP/Dhaka",
    dateOfBirth: "20 Dec 1978",
    placeOfBirth: "Bogura",
    sex: "Male",
    permanentAddress: "Zora Satghoria Para, Shajahanpur, Ranir Hat - 5800, Bogura",
    phone: "+8801728703793",
    employeeId: "SV-250601-001",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=350&auto=format&fit=crop",
    imagePlaceholder: "Male Passport Cover Representation (Click to scan)"
  },
  {
    sampleTitle: "Sample 2: Nurjahan Begum (Rajshahi)",
    fullName: "MST NURJAHAN BEGUM",
    passportNumber: "A31889422",
    previousPassport: "A20194881",
    dateOfIssue: "12 Mar 2025",
    dateOfExpiry: "11 Mar 2035",
    nationality: "Bangladeshi",
    personalNo: "9128847621",
    placeOfIssue: "DIP/Rajshahi",
    dateOfBirth: "15 Apr 1985",
    placeOfBirth: "Rajshahi",
    sex: "Female",
    permanentAddress: "Village: Haripur, Post Office: Court Station - 6201, Rajshahi Sadar, Rajshahi",
    phone: "+8801712345678",
    employeeId: "SV-250601-002",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=350&auto=format&fit=crop",
    imagePlaceholder: "Female Passport Cover Representation (Click to scan)"
  }
];

export const defaultEmployeeChecklist: ChecklistItem[] = [
  { id: 1, name: "Valid Passport (Minimum 6 months validity)", remarks: "Required", checked: true },
  { id: 2, name: "Passport Size Photo (35x45mm, White Background)", remarks: "2 Copies", checked: true },
  { id: 3, name: "National ID Card / Birth Certificate", remarks: "Required", checked: true },
  { id: 4, name: "Educational Certificates", remarks: "As per requirement", checked: false },
  { id: 5, name: "Experience Certificates", remarks: "Minimum 2 years", checked: false },
  { id: 6, name: "Updated CV / Resume", remarks: "Required", checked: true },
  { id: 7, name: "Police Clearance Certificate", remarks: "From Bangladesh Police", checked: false },
  { id: 8, name: "Medical Certificate", remarks: "From Gov. Approved Hospital", checked: false },
  { id: 9, name: "Marriage Certificate (If Married)", remarks: "Required (If Applicable)", checked: false },
  { id: 10, name: "Bank Statement", remarks: "Last 6 Months", checked: false }
];

export const defaultEmployerChecklist: ChecklistItem[] = [
  { id: 1, name: "Employment Contract", remarks: "Signed & Stamped", checked: false },
  { id: 2, name: "Work Permit Approval", remarks: "Issued by National Employment Service", checked: false },
  { id: 3, name: "Invitation Letter", remarks: "From Serbian Employer", checked: false },
  { id: 4, name: "Company Registration Certificate", remarks: "Business Registered in Serbia", checked: false },
  { id: 5, name: "Tax Identification Certificate", remarks: "Company Tax ID", checked: false },
  { id: 6, name: "Company Activity Certificate", remarks: "Proof of Business Activity", checked: false },
  { id: 7, name: "Company Address Proof", remarks: "Utility Bill / Lease Agreement", checked: false },
  { id: 8, name: "Employer ID / Contact Person Details", remarks: "Phone, Email, ID Copy", checked: false }
];

export const timelineSteps: TimelineStep[] = [
  { step: 1, icon: "FileText", title: "Receive Work Permit", subtitle: "Issued by National Employment Service of Serbia", active: true },
  { step: 2, icon: "Passport", title: "Apply for D Visa", subtitle: "At Serbian Embassy (New Delhi / online portal)", active: false },
  { step: 3, icon: "Plane", title: "Enter Serbia", subtitle: "Travel to Belgrade with approved visa & papers", active: false },
  { step: 4, icon: "UserCheck", title: "Register Residence", subtitle: "Within 30 days, apply for Temporary Residence (TRP)", active: false },
  { step: 5, icon: "HeartPulse", title: "Get Health Insurance", subtitle: "Register for national health plan or private cover", active: false },
  { step: 6, icon: "ShieldAlert", title: "Register Local Police", subtitle: "White card registration within 24 hours of entry", active: false },
  { step: 7, icon: "FileSpreadsheet", title: "Get Tax No (PIB)", subtitle: "Register with the Serbian Tax Administration", active: false },
  { step: 8, icon: "CreditCard", title: "Open Bank Account", subtitle: "Set up local RSD and EUR bank accounts", active: false },
  { step: 9, icon: "Users", title: "Social Security", subtitle: "Employer registers you with PIO fund", active: false },
  { step: 10, icon: "Briefcase", title: "Start Employment", subtitle: "Legally begin work under the approved contract", active: false }
];
