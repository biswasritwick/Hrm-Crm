// types/employee.ts

export type Employee = {
    id: number;
    personalInfo: {
        name: string;
        designation: string;
        department: string;
        employeeId: string;
        dateOfJoin: string;
        phone: string;
        email: string;
        birthday: string;
        address: string;
        gender: string;
        image: string;
    };
    emergencyContact?: {
        primary: {
            name: string;
            relationship: string;
            phone: string;
            email: string;
            address: string;
        };
        secondary: {
            name: string;
            relationship: string;
            phone: string;
            email: string;
            address: string;
        };
    };
    education?: {
    college: string;
    degree: string;
    year: string;
  }[];

  experience?: {
    company: string;
    role: string;
    duration: string;
  }[];

  bankAccount?: {
    accountHolderName: string;
    accountNumber: string;
    bankName: string;
    branchName: string;
    ifscCode: string;
    swiftCode: string;
  };

  passportInformation?: {
    passportNumber: string;
    nationality: string;
    issueDate: string;
    expiryDate: string;
    scanCopy: string;
  };

  socialProfile?: {
    linkedin: string;
    twitter: string;
    facebook: string;
    instagram: string;
    whatsapp: string;
  };
};