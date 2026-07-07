import { Employee } from "@/types";
import '../style.css'

type Props = {
    employee: Employee;
};

export default function SocialProfile({
    employee,
}: Props) {
    const social = employee.socialProfile;

    if (!social) return null;

    return (
        <div className="card__wrapper">
            <div className="employee__profile-single-box relative">
                <div className="card__title-wrap flex align-center justify-between mb-[15px]">
                    <h5 className="card__heading-title">
                        Social Profile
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
                                LinkedIn:
                            </h6>
                            <p className="text">
                                {social.linkedin}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Twitter:
                            </h6>
                            <p className="text">
                                {social.twitter}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Facebook:
                            </h6>
                            <p className="text">
                                {social.facebook}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                Instagram:
                            </h6>
                            <p className="text">
                                {social.instagram}
                            </p>
                        </li>

                        <li>
                            <h6 className="title">
                                WhatsApp:
                            </h6>
                            <p className="text">
                                {social.whatsapp}
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}