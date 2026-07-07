import Image from 'next/image';
import Link from 'next/link';
import './style.css';
type EmployeeCardProps = {
    employee: {
        id: number;
        personalInfo: {
            name: string;
            designation: string;
            phone: string;
            image: string;
        };
    };
};

export default function EmployeeCard({
    employee,
}: EmployeeCardProps) {
    return (
        <div className="card__wrapper">
            <div className="employee__wrapper text-center employe_card">
                <div className="employee__thumb mb-[15px] flex justify-center employe_card_image">
                    <Link href={`/hrm/employee-profile/${employee.id}`}>
                        <Image
                            src={employee.personalInfo.image}
                            alt={`${employee.personalInfo.name}'s image`}
                            width={690}
                            height={690}
                            style={{
                                width: '100%',
                                height: 'auto',
                            }}
                        />
                    </Link>
                </div>

                <div className="employee__content">
                    <div className="employee__meta mb-[15px]">
                        <h4 className="mb-2">
                                {employee.personalInfo.name}
                        </h4>

                        <p>{employee.personalInfo.designation}</p>
                    </div>

                    <div className="common-social mb-[20px]">
                        <a target="_blank" href="https://www.facebook.com">
                            <i className="fa-brands fa-facebook-f"></i>
                        </a>

                        <a target="_blank" href="https://x.com">
                            <i className="fa-brands fa-x-twitter"></i>
                        </a>

                        <a target="_blank" href="https://www.linkedin.com">
                            <i className="fa-brands fa-linkedin-in"></i>
                        </a>

                        <a target="_blank" href="https://www.youtube.com/channel">
                            <i className="fa-brands fa-youtube"></i>
                        </a>

                        <a target="_blank" href="#">
                            <i className="fa-thin fa-globe"></i>
                        </a>
                    </div>

                    <div className="employee__btn">
                        <div className="flex items-center justify-center gap-[15px]">
                            <a
                                className="btn btn-outline-primary"
                                href={`tel:${employee.personalInfo.phone}`}
                            >
                                Call
                            </a>

                            <Link
                                className="btn btn-outline-primary"
                                href={`/hrm/employee-profile/${employee.id}`}
                            >
                                View
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}