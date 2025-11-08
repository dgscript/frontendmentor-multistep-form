interface FinishingUp {
  setPageIndex: React.Dispatch<React.SetStateAction<number>>;
  plan: string;
  yearlyMonthly: string;
  addOnOptions: {
    onlineService: boolean;
    largerStorage: boolean;
    customizableProfile: boolean;
  };
  planValue: number;
  addOnsPrice: number;
}

export default function FinishingUp({
  setPageIndex,
  plan,
  yearlyMonthly,
  addOnOptions,
  planValue,
  addOnsPrice,
}: FinishingUp) {
  return (
    <div className="max-lg:px-7 max-lg:pt-10 max-lg:pb-4">
      <h2 className="text-4xl font-bold text-blue-950 mb-2 max-lg:text-3xl">
        Finishing up
      </h2>
      <p className="text-grey-500 mb-9 text-[1.1rem] max-lg:text-[1.25rem]">
        Double-check everything looks OK before confirming.
      </p>

      <div className="bg-blue-50 rounded-md p-5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-blue-950 font-medium">
              {plan} ({yearlyMonthly === "monthly" ? "Monthly" : "Yearly"})
            </p>
            <button
              onClick={() => {
                setPageIndex(1);
              }}
              className="text-grey-500 underline cursor-pointer hover:text-purple-600 transition"
            >
              Change
            </button>
          </div>

          <p className="text-blue-950 font-semibold">
            ${planValue}/{yearlyMonthly === "monthly" ? "mo" : "yr"}
          </p>
        </div>

        {addOnOptions.onlineService ||
        addOnOptions.largerStorage ||
        addOnOptions.customizableProfile ? (
          <div className="h-[1.5px] w-full bg-blue-100 my-5"></div>
        ) : (
          ""
        )}

        <div className="grid gap-3">
          {addOnOptions.onlineService && (
            <div className="flex items-center justify-between">
              <p className="text-grey-500">Online service</p>
              <p className="text-blue-950 font-medium">
                {yearlyMonthly === "monthly" ? "+1/mo" : "+10/yr"}
              </p>
            </div>
          )}

          {addOnOptions.largerStorage && (
            <div className="flex items-center justify-between">
              <p className="text-grey-500">Larger storage</p>
              <p className="text-blue-950 font-medium">
                {yearlyMonthly === "monthly" ? "+2/mo" : "+20/yr"}
              </p>
            </div>
          )}

          {addOnOptions.customizableProfile && (
            <div className="flex items-center justify-between">
              <p className="text-grey-500">Customizable profile</p>
              <p className="text-blue-950 font-medium">
                {yearlyMonthly === "monthly" ? "+2/mo" : "+20/yr"}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center p-5">
        <p className="text-grey-500">
          Total (per {yearlyMonthly === "monthly" ? "month" : "year"})
        </p>
        <p className="text-purple-600 font-bold text-2xl max-lg:text-[1.3rem]">
          +${planValue + addOnsPrice}/
          {yearlyMonthly === "monthly" ? "mo" : "yr"}
        </p>
      </div>
    </div>
  );
}
