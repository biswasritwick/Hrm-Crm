import { Employee } from "@/types";


type Props = {
    employee: Employee;
};

export default function EmergencyContact({ employee }: Props) {
    const emergency = employee.emergencyContact;

    if (!emergency) return null;

    return (
        <div className="card__wrapper">
            <div className="employee__profile-single-box relative">
                <div className="card__title-wrap flex items-center justify-between mb-[10px]">
                    <h5 className="card__heading-title">
                        Emergency Contact
                    </h5>

                    <button type="button" className="edit-icon">
                        <i className="fa-solid fa-pencil"></i>
                    </button>
                </div>

                <div className="grid grid-cols-12 gap-x-6">
                    {[
                        {
                            title: 'Primary Contact',
                            contact: emergency.primary,
                        },
                        {
                            title: 'Secondary Contact',
                            contact: emergency.secondary,
                        },
                    ].map((item) => (
                        <div
                            key={item.title}
                            className="col-span-12 md:col-span-6"
                        >
                            <div className="emergency-contact">
                                <h6 className="card__sub-title mb-2.5">
                                    {item.title}
                                </h6>

                                <ul className="personal-info">
                                    <li>
                                        <h6 className="title">Name:</h6>
                                        <p className="text">
                                            {item.contact.name}
                                        </p>
                                    </li>

                                    <li>
                                        <h6 className="title">
                                            Relationship:
                                        </h6>
                                        <p className="text">
                                            {item.contact.relationship}
                                        </p>
                                    </li>

                                    <li>
                                        <h6 className="title">Phone:</h6>
                                        <p className="text text-link-hover">
                                            <a
                                                href={`tel:${item.contact.phone}`}
                                            >
                                                {item.contact.phone}
                                            </a>
                                        </p>
                                    </li>

                                    <li>
                                        <h6 className="title">Email:</h6>
                                        <p className="text text-link-hover">
                                            <a
                                                href={`mailto:${item.contact.email}`}
                                            >
                                                {item.contact.email}
                                            </a>
                                        </p>
                                    </li>

                                    <li>
                                        <h6 className="title">Address:</h6>
                                        <p className="text">
                                            {item.contact.address}
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}