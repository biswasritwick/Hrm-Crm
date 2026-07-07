import { notFound } from "next/navigation";
import { employees } from "@/data/employees";

import BankAccount from "@/Component/Employee/BankDetails";
import EmergencyContact from "@/Component/Employee/EmergencyContact";
import PassportInformation from "@/Component/Employee/PassportInformation";
import PersonalInfo from "@/Component/Employee/PersonalInfo/PersonalInfo";
import SocialProfile from "@/Component/Employee/SocialProfile";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EmployeeProfile({ params }: Props) {
  const { slug } = await params;

  const employee = employees.find(
    (item) => item.id === Number(slug)
  );
console.log("params", params);
  if (!employee) {
    notFound();
  }

  return (
    <div className="GapTop">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <PersonalInfo employee={employee} />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <EmergencyContact employee={employee} />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <BankAccount employee={employee} />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SocialProfile employee={employee} />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <PassportInformation employee={employee} />
        </div>
      </div>
    </div>
  );
}
