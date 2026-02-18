import { memo } from 'react';
import { ReactComponent as ActiveIcon } from '../assets/icons/status-active.svg';
import { ReactComponent as DischargedIcon } from '../assets/icons/status-discharged.svg';
import { ReactComponent as PendingIcon } from '../assets/icons/status-pending.svg';
import { ReactComponent as CancelledIcon } from '../assets/icons/status-cancelled.svg';
import { ReactComponent as DatabaseIcon } from '../assets/icons/database.svg';
import { ReactComponent as PatientsIcon } from '../assets/icons/patients.svg';
import { ReactComponent as HospitalIcon } from '../assets/icons/hospital.svg';
import { ReactComponent as StatsIcon } from '../assets/icons/stats.svg';
import { ReactComponent as ListIcon } from '../assets/icons/list.svg';

const StatsDashboard = memo(({ stats }) => {
    if (!stats) return null;

    const normalizedStatus = {};
    if (stats.byStatus) {
        Object.entries(stats.byStatus).forEach(([key, value]) => {
            normalizedStatus[key.toLowerCase()] = value;
        });
    }

    const statusIcons = {
        active: <ActiveIcon className="w-5 h-5 text-green-500" />,
        discharged: <DischargedIcon className="w-5 h-5 text-blue-500" />,
        pending: <PendingIcon className="w-5 h-5 text-yellow-500" />,
        cancelled: <CancelledIcon className="w-5 h-5 text-red-500" />,
    };

    const statusColors = {
        active: 'text-green-600',
        discharged: 'text-blue-600',
        pending: 'text-yellow-600',
        cancelled: 'text-red-600',
    };

    return (
        <div className="space-y-6 mb-8">
            {/* Primary Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-all hover:shadow-md">
                    <div className="p-3 bg-blue-50 rounded-xl">
                        <DatabaseIcon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Records</p>
                        <p className="text-3xl font-black text-gray-900">{stats.total || 0}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-all hover:shadow-md">
                    <div className="p-3 bg-green-50 rounded-xl">
                        <PatientsIcon className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Active Cases</p>
                        <p className="text-3xl font-black text-green-600">{normalizedStatus.active || 0}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-all hover:shadow-md">
                    <div className="p-3 bg-purple-50 rounded-xl">
                        <HospitalIcon className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Departments</p>
                        <p className="text-3xl font-black text-purple-600">{Object.keys(stats.byDepartment || {}).length}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Status Breakdown Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <StatsIcon className="w-5 h-5 mr-2 text-blue-500" />
                        Status Distribution
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                        {['active', 'discharged', 'pending', 'cancelled'].map((status) => (
                            <div key={status} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between transition-colors hover:bg-gray-100">
                                <div className="flex items-center space-x-3">
                                    {statusIcons[status]}
                                    <span className="text-sm font-semibold text-gray-700 capitalize">{status}</span>
                                </div>
                                <span className={`text-lg font-bold ${statusColors[status]}`}>{normalizedStatus[status] || 0}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Department Breakdown Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <ListIcon className="w-5 h-5 mr-2 text-purple-500" />
                        Records by Department
                    </h4>
                    <div className="space-y-3 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                        {Object.entries(stats.byDepartment || {})
                            .sort((a, b) => b[1] - a[1])
                            .map(([dept, count]) => (
                                <div key={dept} className="flex items-center justify-between">
                                    <div className="flex flex-col w-full mr-4">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-xs font-bold text-gray-600">{dept}</span>
                                            <span className="text-xs font-black text-blue-600">{count}</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-1.5 border border-gray-50">
                                            <div
                                                className="bg-purple-500 h-1.5 rounded-full transition-all duration-1000 shadow-sm"
                                                style={{ width: `${Math.max((count / stats.total) * 100, 2)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
});

export default StatsDashboard;
