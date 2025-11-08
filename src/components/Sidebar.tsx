export default function Sidebar({
  setPageIndex,
  pageIndex,
}: {
  setPageIndex: React.Dispatch<React.SetStateAction<number>>;
  pageIndex: number;
}) {
  return (
    <div className="lg:relative top-0 left-0 min-w-76 ">
      <img
        src="images/bg-sidebar-desktop.svg"
        alt="Sidebar Background Desktop"
        className="w-full max-lg:hidden"
      />
      <img
        src="images/bg-sidebar-mobile.svg"
        alt="Sidebar Background Mobile"
        className="absolute w-full hidden max-lg:block"
      />
      <div className="flex lg:flex-col gap-7 px-9 py-10 absolute top-0 max-lg:w-full max-lg:justify-center max-lg:gap-5">
        <div className="flex items-center gap-3">
          <button
            className={`border-2 border-white rounded-full px-3 py-1 text-white font-semibold hover:bg-blue-100 hover:text-purple-600 cursor-pointer transition ${
              pageIndex === 0 && "bg-blue-100! text-purple-600!"
            }`}
            onClick={() => {
              setPageIndex(0);
            }}
          >
            1
          </button>
          <div className="select-none max-lg:hidden">
            <p className="text-blue-300 text-[0.8rem] font-semibold">STEP 1</p>
            <p className="font-bold text-white">YOUR INFO</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className={`border-2 border-white rounded-full px-3 py-1 text-white font-semibold hover:bg-blue-100 hover:text-purple-600 cursor-pointer transition ${
              pageIndex === 1 && "bg-blue-100! text-purple-600!"
            }`}
            onClick={() => {
              setPageIndex(1);
            }}
          >
            2
          </button>
          <div className="select-none max-lg:hidden">
            <p className="text-blue-300 text-[0.8rem] font-semibold">STEP 2</p>
            <p className="font-bold text-white">SELECT PLAN</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className={`border-2 border-white rounded-full px-3 py-1 text-white font-semibold hover:bg-blue-100 hover:text-purple-600 cursor-pointer transition ${
              pageIndex === 2 && "bg-blue-100! text-purple-600!"
            }`}
            onClick={() => {
              setPageIndex(2);
            }}
          >
            3
          </button>
          <div className="select-none max-lg:hidden">
            <p className="text-blue-300 text-[0.8rem] font-semibold">STEP 3</p>
            <p className="font-bold text-white">ADD-ONS</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className={`border-2 border-white rounded-full px-3 py-1 text-white font-semibold hover:bg-blue-100 hover:text-purple-600 cursor-pointer transition ${
              pageIndex === 3 && "bg-blue-100! text-purple-600!"
            }`}
            onClick={() => {
              setPageIndex(3);
            }}
          >
            4
          </button>
          <div className="select-none max-lg:hidden">
            <p className="text-blue-300 text-[0.8rem] font-semibold">STEP 4</p>
            <p className="font-bold text-white">SUMMARY</p>
          </div>
        </div>
      </div>
    </div>
  );
}
