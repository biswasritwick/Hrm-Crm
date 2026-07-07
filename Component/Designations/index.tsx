"use client";

import { useMemo, useState } from "react";
import "./style.css";
type Designation = {
    id: number;
    designation: string;
    department: string;
};

export default function DesignationManagement() {
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    const [formData, setFormData] = useState({
        designation: "",
        department: "",
    });

    const [designations, setDesignations] = useState<Designation[]>([
        {
            id: 1,
            designation: "Chief Information Officer",
            department: "Information Technology Department",
        },
        {
            id: 2,
            designation: "Chief Technology Officer",
            department: "Technology Department",
        },
        {
            id: 3,
            designation: "Information Security Analyst",
            department: "Security Department",
        },
        {
            id: 4,
            designation: "Network Administrator",
            department: "Network Operations Department",
        },
        {
            id: 5,
            designation: "Systems Administrator",
            department: "Systems Administration Department",
        },
        {
            id: 6,
            designation: "Database Administrator",
            department: "Database Management Department",
        },
        {
            id: 7,
            designation: "Software Engineer",
            department: "Software Development Department",
        },
        {
            id: 8,
            designation: "Web Developer",
            department: "Web Development Department",
        },
        {
            id: 9,
            designation: "IT Project Manager",
            department: "Project Management Office",
        },
        {
            id: 10,
            designation: "IT Support Specialist",
            department: "IT Support Department",
        },
        {
            id: 11,
            designation: "HR Manager",
            department: "Human Resources",
        },
        {
            id: 12,
            designation: "UI/UX Designer",
            department: "Design Department",
        },
    ]);

    const filteredData = useMemo(() => {
        return designations.filter(
            (item) =>
                item.designation
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                item.department
                    .toLowerCase()
                    .includes(search.toLowerCase())
        );
    }, [designations, search]);

    const totalPages = Math.ceil(
        filteredData.length / perPage
    );

    const startIndex = (currentPage - 1) * perPage;

    const paginatedData = filteredData.slice(
        startIndex,
        startIndex + perPage
    );

    const handleSubmit = (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (
            !formData.designation ||
            !formData.department
        ) {
            return;
        }

        setDesignations((prev) => [
            {
                id: Date.now(),
                designation: formData.designation,
                department: formData.department,
            },
            ...prev,
        ]);

        setFormData({
            designation: "",
            department: "",
        });

        setShowForm(false);
    };

    return (
        <div className="card__wrapper GapTop">
            <div className="designationManagement_main">

                {/* Header */}

                <div className="card__title-wrap flex items-center justify-between mb-[20px]">
                    <h5 className="card__heading-title">
                        Designation List
                    </h5>

                    <button
                        type="button"
                        className="edit-icon"
                        onClick={() =>
                            setShowForm(!showForm)
                        }
                    >
                        <i className="fa-solid fa-plus"></i>
                    </button>
                </div>

                {/* Form */}

                {showForm && (
                    <div className="mb-[30px] border-b pb-[20px]">
                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-12 gap-[20px]"
                        >
                            <div className="col-span-12 md:col-span-6">
                                <label className="block mb-[8px]">
                                    Designation
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.designation
                                    }
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            designation:
                                                e.target
                                                    .value,
                                        })
                                    }
                                    className="input-style w-full"
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <label className="block mb-[8px]">
                                    Department
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.department
                                    }
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            department:
                                                e.target
                                                    .value,
                                        })
                                    }
                                    className="input-style w-full"
                                />
                            </div>

                            <div className="col-span-12">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Save Designation
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Search + Entries */}

                <div className="flex flex-wrap items-center justify-between gap-4 mb-[20px]">
                    <div className="flex items-center gap-2">
                        <span>Show</span>

                        <select
                            value={perPage}
                            onChange={(e) => {
                                setPerPage(
                                    Number(
                                        e.target.value
                                    )
                                );
                                setCurrentPage(1);
                            }}
                            className="input-style"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                        </select>

                        <span>entries</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span>Search:</span>

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => {
                                setSearch(
                                    e.target.value
                                );
                                setCurrentPage(1);
                            }}
                            className="input-style"
                        />
                    </div>
                </div>

                {/* Table */}

                <div className="overflow-x-auto">
                    <table className="w-full whitespace-nowrap table__style">
                        <thead>
                            <tr>
                                <th className="text-left py-4">
                                    Designation
                                </th>

                                <th className="text-left py-4">
                                    Department
                                </th>

                                <th className="text-left py-4">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {paginatedData.map(
                                (item) => (
                                    <tr key={item.id}>
                                        <td className="py-4">
                                            {
                                                item.designation
                                            }
                                        </td>

                                        <td className="py-4">
                                            {
                                                item.department
                                            }
                                        </td>

                                        <td>
                                            <div className="flex items-center gap-[10px]">
                                                <button
                                                    type="button"
                                                    className="table__icon edit"
                                                >
                                                    <i className="fa-solid fa-pen"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    className="table__icon delete"
                                                >
                                                    <i className="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}

                <div className="flex flex-wrap items-center justify-between gap-4 mt-[20px]">
                    <p>
                        Showing {filteredData.length === 0 ? 0 : startIndex + 1}
                        {" "}to{" "}
                        {Math.min(
                            startIndex + perPage,
                            filteredData.length
                        )}{" "}
                        of {filteredData.length} entries
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            disabled={
                                currentPage === 1
                            }
                            onClick={() =>
                                setCurrentPage(
                                    (prev) => prev - 1
                                )
                            }
                        >
                            Prev
                        </button>

                        {Array.from(
                            {
                                length: totalPages,
                            },
                            (_, i) => i + 1
                        ).map((page) => (
                            <button
                                key={page}
                                onClick={() =>
                                    setCurrentPage(
                                        page
                                    )
                                }
                                className={
                                    currentPage ===
                                    page
                                        ? "active-page"
                                        : ""
                                }
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            disabled={
                                currentPage ===
                                totalPages
                            }
                            onClick={() =>
                                setCurrentPage(
                                    (prev) => prev + 1
                                )
                            }
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}