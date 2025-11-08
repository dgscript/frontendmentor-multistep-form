export default function NextBackButtons({
  validatePersonalInfo,
  pageIndex,
  setPageIndex,
  personalInfoValidation,
}: {
  validatePersonalInfo: () => void;
  setPageIndex: React.Dispatch<React.SetStateAction<number>>;
  pageIndex: number;
  personalInfoValidation: {
    name: boolean | string;
    email: boolean | string;
    phoneNumber: boolean | string;
  };
}) {
  function nextPage() {
    if (pageIndex === 0) {
      validatePersonalInfo();
    } else {
      setPageIndex((prev) => prev + 1);
    }
  }

  function prevPage() {
    if (pageIndex !== 0) {
      setPageIndex((prev) => prev - 1);
    }
  }

  function finalPersonalInfoCheck() {
    if (
      personalInfoValidation.email &&
      personalInfoValidation.email !== "null" &&
      personalInfoValidation.email !== "invalid" &&
      personalInfoValidation.name &&
      personalInfoValidation.name !== "null" &&
      personalInfoValidation.phoneNumber &&
      personalInfoValidation.phoneNumber !== "null" &&
      personalInfoValidation.phoneNumber !== "invalid" &&
      personalInfoValidation.phoneNumber !== "empty"
    ) {
      setPageIndex(4);
    } else {
      validatePersonalInfo();
      setPageIndex(0);
    }
  }

  return (
    <div className="flex justify-between max-lg:bg-white max-lg:fixed max-lg:w-full max-lg:p-4 max-lg:bottom-0 max-lg:left-0">
      {pageIndex !== 0 && (
        <button
          className="font-medium text-grey-500 cursor-pointer hover:text-blue-700 transition max-lg:text-[0.9rem]"
          onClick={() => {
            prevPage();
          }}
        >
          Go Back
        </button>
      )}
      {pageIndex !== 3 ? (
        <button
          className="bg-blue-950 text-white py-3 px-7 rounded-lg hover:bg-blue-700 transition cursor-pointer ml-auto max-lg:px-4"
          onClick={() => {
            nextPage();
          }}
        >
          Next Step
        </button>
      ) : (
        <button
          className="bg-purple-600 text-white py-3 px-7 rounded-lg hover:bg-purple-200 transition cursor-pointer ml-auto"
          onClick={() => {
            finalPersonalInfoCheck();
          }}
        >
          Confirm
        </button>
      )}
    </div>
  );
}
