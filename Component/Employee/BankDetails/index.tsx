import { Employee } from "@/types";
import '../style.css'
type Props = {
    employee: Employee;
};

export default function BankAccount({ employee }: Props) {
    const bank = employee.bankAccount;

    if (!bank) return null;

    return (
        <div className="card__wrapper">
            <div className="employee__profile-single-box relative">
                <div className="card__title-wrap flex align-center justify-between mb-[15px]">
                    <h5 className="card__heading-title">
                        Bank Account
                    </h5>

                    <button
                        type="button"
                        className="edit-icon"
                    >
                        <i className="fa-solid fa-pencil"></i>
                    </button>
                </div>

                <div className="personal-info-wrapper bank__account">
                    <ul className="personal-info different-info">
                        <li>
                            <h6 className="title">
                                Account Holder Name:
                            </h6>
                            <p className="text">
                                {bank.accountHolderName}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Account Number:
                            </h6>
                            <p className="text">
                                {bank.accountNumber}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Bank Name:
                            </h6>
                            <p className="text">
                                {bank.bankName}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Branch Name:
                            </h6>
                            <p className="text">
                                {bank.branchName}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                IFSC Code:
                            </h6>
                            <p className="text">
                                {bank.ifscCode}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                SWIFT Code:
                            </h6>
                            <p className="text">
                                {bank.swiftCode}
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}