import type React from "react";

interface SelectPlan {
  plan: string;
  setPlan: React.Dispatch<React.SetStateAction<string>>;
  yearlyMonthly: string;
  setYearlyMonthly: React.Dispatch<React.SetStateAction<string>>;
}

export default function SelectPlan({
  plan,
  setPlan,
  yearlyMonthly,
  setYearlyMonthly,
}: SelectPlan) {
  return (
    <div className="max-lg:px-7 max-lg:pt-10 max-lg:pb-7">
      <h2 className="text-4xl font-bold text-blue-950 mb-2 max-lg:text-3xl">
        Select your plan
      </h2>
      <p className="text-grey-500 mb-9 text-[1.1rem]">
        You have the option of monthly or yearly billing.
      </p>

      <div className="grid lg:grid-cols-3 gap-5">
        <div
          role="button"
          onClick={() => {
            setPlan("Arcade");
          }}
          className={`transition cursor-pointer *:select-none border-2 rounded-lg border-purple-200 p-5 ${
            plan === "Arcade" && "border-purple-600 bg-blue-50"
          } max-lg:flex max-lg:items-center max-lg:gap-5 max-lg:p-4`}
        >
          <img
            src="images/icon-arcade.svg"
            alt="Arcade Plan"
            className="lg:mb-10"
          />

          <div>
            <p className="text-[1.1rem] font-semibold text-blue-700">Arcade</p>
            <p className="text-grey-500">
              {yearlyMonthly === "monthly" ? "$9/mo" : "$90/yr"}
            </p>
            {yearlyMonthly === "yearly" && (
              <p className="text-blue-700 text-[0.9rem]">2 months free</p>
            )}
          </div>
        </div>

        <div
          role="button"
          onClick={() => {
            setPlan("Advanced");
          }}
          className={`transition cursor-pointer *:select-none border-2 rounded-lg border-purple-200 p-5 ${
            plan === "Advanced" && "border-purple-600 bg-blue-50"
          } max-lg:flex max-lg:items-center max-lg:gap-5 max-lg:p-4`}
        >
          <img
            src="images/icon-advanced.svg"
            alt="Arcade Plan"
            className="lg:mb-10"
          />

          <div>
            <p className="text-[1.1rem] font-semibold text-blue-700">
              Advanced
            </p>
            <p className="text-grey-500">
              {yearlyMonthly === "monthly" ? "$12/mo" : "$120/yr"}
            </p>
            {yearlyMonthly === "yearly" && (
              <p className="text-blue-700 text-[0.9rem]">2 months free</p>
            )}
          </div>
        </div>

        <div
          role="button"
          onClick={() => {
            setPlan("Pro");
          }}
          className={`transition cursor-pointer *:select-none border-2 rounded-lg border-purple-200 p-5 ${
            plan === "Pro" && "border-purple-600 bg-blue-50"
          } max-lg:flex max-lg:items-center max-lg:gap-5 max-lg:p-4`}
        >
          <img
            src="images/icon-pro.svg"
            alt="Arcade Plan"
            className="lg:mb-10"
          />

          <div>
            <p className="text-[1.1rem] font-semibold text-blue-700">Pro</p>
            <p className="text-grey-500">
              {yearlyMonthly === "monthly" ? "$15/mo" : "$150/yr"}
            </p>
            {yearlyMonthly === "yearly" && (
              <p className="text-blue-700 text-[0.9rem]">2 months free</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-blue-100 rounded-md flex justify-center py-3 mt-8">
        <div className="flex gap-4">
          <p
            className={`cursor-pointer text-grey-500 font-medium select-none transition ${
              yearlyMonthly === "monthly" && "text-blue-700!"
            }`}
            onClick={() => {
              setYearlyMonthly("monthly");
            }}
          >
            Monthly
          </p>
          {/* switch button */}
          <div role="button" id="switch" className="relative">
            <label htmlFor="switchBall"></label>
            <input
              type="checkbox"
              name="switchBall"
              id="switchBall"
              checked={yearlyMonthly === "monthly" ? false : true}
              onChange={() => {
                setYearlyMonthly((prev) => {
                  if (prev === "monthly") {
                    return "yearly";
                  } else {
                    return "monthly";
                  }
                });
              }}
            />
          </div>
          <p
            className={`text-grey-500 font-medium select-none cursor-pointer transition ${
              yearlyMonthly === "yearly" && "text-blue-700!"
            }`}
            onClick={() => {
              setYearlyMonthly("yearly");
            }}
          >
            Yearly
          </p>
        </div>
      </div>
    </div>
  );
}
