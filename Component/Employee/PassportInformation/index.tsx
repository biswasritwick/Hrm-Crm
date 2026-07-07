import { Employee } from "@/types";
import '../style.css'

type Props = {
    employee: Employee;
};

export default function PassportInformation({
    employee,
}: Props) {
    const passport = employee.passportInformation;

    if (!passport) return null;

    return (
        <div className="card__wrapper">
            <div className="employee__profile-single-box relative">
                <div className="card__title-wrap flex align-center justify-between mb-[15px]">
                    <h5 className="card__heading-title">
                        Passport Information
                    </h5>

                    <button
                        type="button"
                        className="edit-icon"
                    >
                        <i className="fa-solid fa-pencil"></i>
                    </button>
                </div>

                <div className="personal-info-wrapper">
                    <ul className="personal-info different-info">
                        <li>
                            <h6 className="title">
                                Passport Number:
                            </h6>
                            <p className="text">
                                {passport.passportNumber}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Nationality:
                            </h6>
                            <p className="text">
                                {passport.nationality}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Issue Date:
                            </h6>
                            <p className="text">
                                {passport.issueDate}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Expiry Date:
                            </h6>
                            <p className="text">
                                {passport.expiryDate}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Scan Copy:
                            </h6>
                            <p className="text">
                                {passport.scanCopy}
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}