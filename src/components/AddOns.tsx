import { useRef } from "react";

interface AddOns {
  yearlyMonthly: string;
  addOnOptions: {
    onlineService: boolean;
    largerStorage: boolean;
    customizableProfile: boolean;
  };
  setAddOnOptions: React.Dispatch<
    React.SetStateAction<{
      onlineService: boolean;
      largerStorage: boolean;
      customizableProfile: boolean;
    }>
  >;
}

export default function AddOns({
  yearlyMonthly,
  addOnOptions,
  setAddOnOptions,
}: AddOns) {
  const onlineService = useRef<HTMLInputElement | null>(null);
  const largerStorage = useRef<HTMLInputElement | null>(null);
  const customizableProfile = useRef<HTMLInputElement | null>(null);

  return (
    <div className="max-lg:px-7 max-lg:pt-10 max-lg:pb-10">
      <h2 className="text-4xl font-bold text-blue-950 mb-2 max-lg:text-3xl">
        Pick add-ons
      </h2>
      <p className="text-grey-500 mb-9 text-[1.1rem] max-lg:text-[1.25rem] max-lg:mb-7">
        Add-ons help enhance your gaming experience.
      </p>

      <div className="grid gap-5 max-lg:gap-4">
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (onlineService.current !== null) {
              onlineService.current.checked = !onlineService.current.checked;
              setAddOnOptions((prev) => ({
                ...prev,
                onlineService: !prev.onlineService,
              }));
            }
          }}
          className="addon-checkbox-container cursor-pointer transition border-2 border-purple-200 hover:border-purple-600! rounded-lg flex items-center gap-6 px-5 py-4"
        >
          <div className="addon-checkbox border-2 border-purple-200 w-6 h-5 rounded-sm grid items-center justify-center">
            <img src="images/icon-checkmark.svg" alt="checkmark" />
            <input
              type="checkbox"
              ref={onlineService}
              defaultChecked={addOnOptions.onlineService ? true : false}
            />
          </div>
          <div className="flex justify-between w-full items-center">
            <div>
              <p className="text-blue-950 font-medium text-[1.1rem]">
                Online service
              </p>
              <p className="text-grey-500">Acess to multiplayer games</p>
            </div>
            <p className="text-purple-600">
              {yearlyMonthly === "monthly" ? "+$1/mo" : "+$10/yr"}
            </p>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (largerStorage.current !== null) {
              largerStorage.current.checked = !largerStorage.current.checked;
              setAddOnOptions((prev) => ({
                ...prev,
                largerStorage: !prev.largerStorage,
              }));
            }
          }}
          className="addon-checkbox-container cursor-pointer transition border-2 border-purple-200 hover:border-purple-600! rounded-lg flex items-center gap-6 px-5 py-4"
        >
          <div className="addon-checkbox border-2 border-purple-200 w-6 h-5 rounded-sm grid items-center justify-center">
            <img src="images/icon-checkmark.svg" alt="checkmark" />
            <input
              type="checkbox"
              ref={largerStorage}
              defaultChecked={addOnOptions.largerStorage ? true : false}
            />
          </div>
          <div className="flex justify-between w-full items-center">
            <div>
              <p className="text-blue-950 font-medium text-[1.1rem]">
                Larger storage
              </p>
              <p className="text-grey-500">Extra 1TB of cloud save</p>
            </div>
            <p className="text-purple-600">
              {yearlyMonthly === "monthly" ? "+$2/mo" : "+$20/yr"}
            </p>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (customizableProfile.current !== null) {
              customizableProfile.current.checked =
                !customizableProfile.current.checked;
              setAddOnOptions((prev) => ({
                ...prev,
                customizableProfile: !prev.customizableProfile,
              }));
            }
          }}
          className="addon-checkbox-container cursor-pointer transition border-2 border-purple-200 hover:border-purple-600! rounded-lg flex items-center gap-6 px-5 py-4"
        >
          <div className="addon-checkbox border-2 border-purple-200 w-6 h-5 rounded-sm grid items-center justify-center">
            <img src="images/icon-checkmark.svg" alt="checkmark" />
            <input
              type="checkbox"
              ref={customizableProfile}
              defaultChecked={addOnOptions.customizableProfile ? true : false}
            />
          </div>
          <div className="flex justify-between w-full items-center">
            <div>
              <p className="text-blue-950 font-medium text-[1.1rem]">
                Customizable profile
              </p>
              <p className="text-grey-500">Custom theme on your profile</p>
            </div>
            <p className="text-purple-600">
              {yearlyMonthly === "monthly" ? "+$2/mo" : "+$20/yr"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
