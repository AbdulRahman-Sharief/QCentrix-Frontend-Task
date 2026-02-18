import { useEffect, memo } from 'react';
import { ReactComponent as CheckIcon } from '../assets/icons/check.svg';
import { ReactComponent as CloseIcon } from '../assets/icons/close.svg';

const Notification = memo(({ message, type, onClose }) => {
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message) return null;

    const bgStyles = type === 'success' ? 'bg-green-600' : 'bg-red-600';

    return (
        <div className="fixed bottom-8 right-8 z-[100] animate-bounce">
            <div className={`${bgStyles} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 transition-all transform hover:scale-105`}>
                {type === 'success' ? (
                    <CheckIcon className="w-6 h-6" />
                ) : (
                    <CloseIcon className="w-6 h-6" />
                )}
                <span className="font-bold">{message}</span>
                <button onClick={onClose} className="ml-4 hover:opacity-75">
                    <CloseIcon className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
});

export default Notification;
