
const Modal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center">
      <div className="relative p-8 bg-white w-96 mx-auto rounded-lg shadow-lg dark:bg-gray-800 transform transition-all duration-300 ease-in-out scale-95 hover:scale-100">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856a2 2 0 001.789-2.009L18 7.5a2 2 0 00-1.789-2.009L12.5 3a2 2 0 00-1.789 2.009L5.2 5.5a2 2 0 00-1.789 2.009L3.5 16.991A2 2 0 005.2 19.009z"
            ></path>
          </svg>
          <h3 className="mt-2 text-xl font-medium text-gray-900 dark:text-white">
            Are you sure you want to delete?
          </h3>
          <div className="mt-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This action cannot be undone. All related data will be
              permanently removed.
            </p>
          </div>
        </div>
        <div className="mt-5 sm:mt-6 flex justify-around">
          <button
            onClick={onClose}
            type="button"
            className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            type="button"
            className="ml-3 inline-flex justify-center w-full rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;