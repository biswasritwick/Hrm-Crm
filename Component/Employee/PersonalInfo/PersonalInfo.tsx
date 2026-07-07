// components/employee/PersonalInfo.tsx

import { Employee } from '@/types';
import Image from 'next/image';


type Props = {
    employee: Employee;
};

export default function PersonalInfo({ employee }: Props) {
    const { personalInfo } = employee;

    return (
        <div className="card__wrapper height-equal">
            <div className="employee__profile-single-box relative">
                <div className="card__title-wrap flex items-center justify-between mb-[15px]">
                    <h5 className="card__heading-title">
                        Personal Information
                    </h5>

                    <button type="button" className="edit-icon">
                        <i className="fa-solid fa-pencil"></i>
                    </button>
                </div>

                <div className="profile-view flex flex-wrap justify-between items-start gap-7">
                    <div className="flex flex-wrap items-start gap-[10px] sm:gap-[20px]">
                        <div className="profile-img-wrap">
                            <div className="profile-img">
                                <Image
                                    src={personalInfo.image}
                                    alt={personalInfo.name}
                                    width={150}
                                    height={150}
                                />
                            </div>
                        </div>

                        <div className="profile-info">
                            {personalInfo.name && (
                                <h3 className="user-name mb-[15px]">
                                    {personalInfo.name}
                                </h3>
                            )}
                            {personalInfo.designation && (
                                <h6 className="text-muted mb-[5px]">
                                    {personalInfo.designation}
                                </h6>
                            )}
                            {personalInfo.department && (
                                <p className="block text-muted span">
                                    {personalInfo.department}
                                </p>
                            )}
                            {personalInfo.employeeId && (

                                <h6 className="small employee-id text-black mb-[5px] mt-[5px]">
                                    Employee ID : {personalInfo.employeeId}
                                </h6>

                            )}
                            {personalInfo.dateOfJoin && (
                                <p className="block text-muted span">
                                    Date of Join : {personalInfo.dateOfJoin}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="personal-info-wrapper pe-5">
                        <ul className="personal-info ">
                            {personalInfo.phone && (
                                <li>
                                    <h6 className="title">Phone:</h6>
                                    <p className="text text-link-hover">
                                        <a href={`tel:${personalInfo.phone}`}>
                                            {personalInfo.phone}
                                        </a>
                                    </p>
                                </li>
                            )}

                            {personalInfo.email && (
                                <li>
                                    <h6 className="title">Email:</h6>
                                    <p className="text text-link-hover">
                                        <a href={`mailto:${personalInfo.email}`}>
                                            {personalInfo.email}
                                        </a>
                                    </p>
                                </li>
                            )}

                            {personalInfo.birthday && (
                                <li>
                                    <h6 className="title">Birthday:</h6>
                                    <p className="text">
                                        {personalInfo.birthday}
                                    </p>
                                </li>
                            )}

                            {personalInfo.address && (
                                <li>
                                    <h6 className="title">Address:</h6>
                                    <p className="text">
                                        {personalInfo.address}
                                    </p>
                                </li>
                            )}

                            {personalInfo.gender && (
                                <li>
                                    <h6 className="title">Gender:</h6>
                                    <p className="text">
                                        {personalInfo.gender}
                                    </p>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}