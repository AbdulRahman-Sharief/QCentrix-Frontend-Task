import { memo } from 'react';
import { ReactComponent as SearchIcon } from '../assets/icons/search.svg';

const Filters = memo(({
    search,
    setSearch,
    status,
    setStatus,
    department,
    setDepartment,
    departments,
    statuses
}) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                {/* Search Input */}
                <div className="md:col-span-2">
                    <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Search Records
                    </label>
                    <div className="relative group">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        </span>
                        <input
                            type="text"
                            id="search"
                            className="block w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 sm:text-sm"
                            placeholder="Search by name, ID, or diagnosis..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Status Filter */}
                <div>
                    <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Status
                    </label>
                    <select
                        id="status"
                        className="block w-full py-2.5 px-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 sm:text-sm"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        {statuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                {/* Department Filter */}
                <div>
                    <label htmlFor="department" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Department
                    </label>
                    <select
                        id="department"
                        className="block w-full py-2.5 px-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 sm:text-sm"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                    >
                        <option value="">All Departments</option>
                        {departments.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
});

export default Filters;
