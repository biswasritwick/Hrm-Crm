import EmployeeCard from "@/Component/EmployeeCard"
import { employees } from '@/data/employees';
export default function Employee() {
    return (
        <div className='flex flex-col gap-5 GapTop'>
            <div className="grid grid-cols-12 gap-5 employee-filter-grid">
                <div className="col-span-12 xl:col-span-3 ">
                    <div className="card__wrapper">
                        <div className="search-box">
                            <input className="form-control" id="employeeName" placeholder="Employee Name" type="text" />
                        </div>
                    </div>
                </div>
                <div className="col-span-12 xl:col-span-3 ">
                    <div className="card__wrapper">
                        <div className="search-box">
                            <input className="form-control" id="employeeName" placeholder="Employee Name" type="text" />
                        </div>
                    </div>
                </div>
                <div className="col-span-12 xl:col-span-3 ">
                    <div className="card__wrapper">
                        <div className="search-box">
                            <input className="form-control" id="employeeName" placeholder="Employee Name" type="text" />
                        </div>
                    </div>
                </div>
                <div className="col-span-12 xl:col-span-3 ">
                    <div className="card__wrapper">

                        <div className="flex items-center justify-between flex-wrap gap-4 employee-actions">
                            <button type="button" className="btn btn-secondary">
                                Filters
                            </button>

                            <button
                                type="button"
                                className="btn btn-primary employee-add-btn"
                                data-bs-toggle="modal"
                                data-bs-target="#addNewEmployee"
                            >
                                Add Employee
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <div className="grid grid-cols-12 gap-5 employee-filter-grid">

                {employees.map((employee) => (
                    <div
                        key={employee.id}
                        className="col-span-12 md:col-span-6 xl:col-span-3 "
                    >
                        <EmployeeCard employee={employee} />
                    </div>
                ))}
            </div>
        </div>
    )
} ``