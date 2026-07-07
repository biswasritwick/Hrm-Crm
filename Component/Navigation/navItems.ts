import {
  FiHome,
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiAward,
} from 'react-icons/fi';

export const navItems = [
  {
    title: 'Dashboards',
    icon: FiHome,
    href: '/dashboard',
    submenu: [
      { title: 'Overview', href: '/dashboard/overview' },
      { title: 'Analytics', href: '/dashboard/analytics' },
    ],
  },
  {
    title: 'HRM',
    icon: FiUsers,
    href: '/Hrm',
    submenu: [
      { title: 'Employees', href: '/Hrm/Employee' },
      { title: 'Employee Profile', href: '/Hrm/EmployeeProfile' },
      { title: 'Designations', href: '/Hrm/designations' },
      { title: 'Leave', href: '/Hrm/leave' },
    ],
  },
  {
    title: 'CRM',
    icon: FiUsers,
    href: '/crm',
    submenu: [
      { title: 'Contacts', href: '/crm/contacts' },
      { title: 'Deals', href: '/crm/deals' },
      { title: 'Tasks', href: '/crm/tasks' },
    ],
  },
  {
    title: 'Projects',
    icon: FiBriefcase,
    href: '/projects',
    submenu: [
      { title: 'Active Projects', href: '/projects/active' },
      { title: 'Completed', href: '/projects/completed' },
      { title: 'Team', href: '/projects/team' },
    ],
  },
  {
    title: 'Payroll',
    icon: FiFileText,
    href: '/payroll',
    submenu: [
      { title: 'Salaries', href: '/payroll/salaries' },
      { title: 'Deductions', href: '/payroll/deductions' },
      { title: 'Reports', href: '/payroll/reports' },
    ],
  },
  {
    title: 'Award',
    icon: FiAward,
    href: '/award',
    submenu: [
      { title: 'Achievements', href: '/award/achievements' },
      { title: 'Recognition', href: '/award/recognition' },
    ],
  },
];