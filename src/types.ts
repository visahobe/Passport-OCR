export interface PassportData {
  fullName: string;
  passportNumber: string;
  previousPassport: string;
  dateOfIssue: string;
  dateOfExpiry: string;
  nationality: string;
  personalNo: string;
  placeOfIssue: string;
  dateOfBirth: string;
  placeOfBirth: string;
  sex: string;
  permanentAddress: string;
  phone: string;
  employeeId: string;
  photoUrl: string; // Dynamic passport/crop photo
}

export interface ChecklistItem {
  id: number;
  name: string;
  remarks: string;
  checked: boolean;
}

export interface TimelineStep {
  step: number;
  icon: string;
  title: string;
  subtitle: string;
  active: boolean;
}
