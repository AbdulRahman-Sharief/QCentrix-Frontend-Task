import { useState, useEffect, useCallback } from 'react';
import { ReactComponent as CloseIcon } from '../assets/icons/close.svg';
import { ReactComponent as ErrorIcon } from '../assets/icons/error.svg';
import { ReactComponent as SpinnerIcon } from '../assets/icons/spinner.svg';

const initialFormState = {
    patientId: '',
    patientName: '',
    dateOfBirth: '',
    diagnosis: '',
    admissionDate: '',
    dischargeDate: '',
    status: 'Active',
    department: ''
};

const RecordForm = ({ isOpen, onClose, onSuccess, statuses, departments }) => {
    const [formData, setFormData] = useState(initialFormState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setFormData(initialFormState);
            setError(null);
        }
    }, [isOpen]);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

    const validateForm = useCallback((data) => {
        if (data.dischargeDate && data.admissionDate) {
            if (new Date(data.dischargeDate) < new Date(data.admissionDate)) {
                return 'Discharge date cannot be before admission date';
            }
        }
        return null;
    }, []);

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const dataToSubmit = {
            ...formData,
            dischargeDate: formData.dischargeDate || null
        };

        const validationError = validateForm(dataToSubmit);
        if (validationError) {
            setError(validationError);
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:3001/api/records', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSubmit),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to create record');
            }

            onSuccess();
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    }, [formData, validateForm, onSuccess, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background Overlay */}
                <div
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm"
                    aria-hidden="true"
                    onClick={onClose}
                />

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full border border-gray-100">
                    <div className="bg-white px-8 pt-6 pb-4">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-900" id="modal-title">
                                Create Clinical Record
                            </h3>
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 p-1.5 rounded-full"
                            >
                                <CloseIcon className="h-6 w-6" />
                            </button>
                        </div>

                        {error && (
                            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <ErrorIcon className="h-5 w-5 text-red-500" />
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-red-800">{error}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="patientId" className="block text-sm font-semibold text-gray-700 mb-1">Patient ID (P###) <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        name="patientId"
                                        id="patientId"
                                        required
                                        pattern="^P\d+$"
                                        placeholder="e.g. P001"
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.patientId}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="patientName" className="block text-sm font-semibold text-gray-700 mb-1">Patient Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        name="patientName"
                                        id="patientName"
                                        required
                                        minLength="2"
                                        placeholder="Full Name"
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.patientName}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        id="dateOfBirth"
                                        required
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="department" className="block text-sm font-semibold text-gray-700 mb-1">Department <span className="text-red-500">*</span></label>
                                    <select
                                        name="department"
                                        id="department"
                                        required
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.department}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Department</option>
                                        {departments.map((d) => (
                                            <option key={d} value={d}>{d}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="diagnosis" className="block text-sm font-semibold text-gray-700 mb-1">Diagnosis <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    name="diagnosis"
                                    id="diagnosis"
                                    required
                                    minLength="2"
                                    className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    value={formData.diagnosis}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="admissionDate" className="block text-sm font-semibold text-gray-700 mb-1">Admission Date <span className="text-red-500">*</span></label>
                                    <input
                                        type="date"
                                        name="admissionDate"
                                        id="admissionDate"
                                        required
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.admissionDate}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="dischargeDate" className="block text-sm font-semibold text-gray-700 mb-1">Discharge Date (Optional)</label>
                                    <input
                                        type="date"
                                        name="dischargeDate"
                                        id="dischargeDate"
                                        className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.dischargeDate}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
                                <select
                                    name="status"
                                    id="status"
                                    required
                                    className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    {statuses.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 px-4 py-3 bg-white border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center justify-center">
                                            <SpinnerIcon className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                                            Creating...
                                        </span>
                                    ) : 'Create Record'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecordForm;
