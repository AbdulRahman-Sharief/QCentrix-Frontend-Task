import { memo } from 'react';
import { ReactComponent as CloseIcon } from '../assets/icons/close.svg';
import { ReactComponent as TrashIcon } from '../assets/icons/trash.svg';
import { ReactComponent as SpinnerIcon } from '../assets/icons/spinner.svg';

const DeleteConfirmationModal = memo(({ isOpen, onClose, onConfirm, record, isDeleting }) => {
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

                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full border border-gray-100">
                    <div className="bg-white px-8 pt-6 pb-6">
                        <div className="flex justify-end">
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 p-1.5 rounded-full"
                            >
                                <CloseIcon className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="text-center sm:text-left">
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 sm:mx-0 mb-4">
                                <TrashIcon className="h-8 w-8 text-red-600" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-2" id="modal-title">
                                Delete Record
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Are you sure you want to delete the record for <span className="font-bold text-gray-700">{record?.patientName}</span>?
                                    This action cannot be undone and the record will be permanently removed from our servers.
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-4 py-3 bg-white border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={onConfirm}
                                disabled={isDeleting}
                                className={`flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 ${isDeleting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isDeleting ? (
                                    <span className="flex items-center justify-center">
                                        <SpinnerIcon className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                                        Deleting...
                                    </span>
                                ) : 'Delete Record'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default DeleteConfirmationModal;
