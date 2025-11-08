import "./App.css";
import Sidebar from "./components/Sidebar";
import PersonalInfo from "./components/PersonalInfo";
import NextBackButtons from "./components/NextBackButtons";
import SelectPlan from "./components/SelectPlan";
import AddOns from "./components/AddOns";
import FinishingUp from "./components/FinishingUp";
import ThankYou from "./components/ThankYou";
import { useEffect, useState } from "react";

function App() {
  const [pageHeight, setPageHeight] = useState<number | null>(null);
  const [pageWidth, setPageWidth] = useState<number | null>(null);
  const [pageIndex, setPageIndex] = useState<number>(0);
  /* personal info states */
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [personalInfoValidation, setPersonalInfoValidation] = useState<{
    name: boolean | string;
    email: boolean | string;
    phoneNumber: boolean | string;
  }>({
    /* false = invalid, true = valid */
    name: "null",
    email: "null",
    phoneNumber: "null",
  });
  /* select plans states */
  const [plan, setPlan] = useState<string>("Arcade");
  const [yearlyMonthly, setYearlyMonthly] = useState<string>("monthly");
  /* add-ons states */
  const [addOnOptions, setAddOnOptions] = useState<{
    onlineService: boolean;
    largerStorage: boolean;
    customizableProfile: boolean;
  }>({
    onlineService: false,
    largerStorage: false,
    customizableProfile: false,
  });
  /* final price */
  const [planValue, setPlanValue] = useState<number>(0);
  const [addOnsPrice, setAddOnsPrice] = useState<number>(0);

  /* sets the plan value */
  useEffect(() => {
    if (plan === "Arcade" && yearlyMonthly === "monthly") {
      setPlanValue(9);
    } else if (plan === "Arcade" && yearlyMonthly === "yearly") {
      setPlanValue(90);
    }

    if (plan === "Advanced" && yearlyMonthly === "monthly") {
      setPlanValue(12);
    } else if (plan === "Advanced" && yearlyMonthly === "yearly") {
      setPlanValue(120);
    }

    if (plan === "Pro" && yearlyMonthly === "monthly") {
      setPlanValue(15);
    } else if (plan === "Pro" && yearlyMonthly === "yearly") {
      setPlanValue(150);
    }
  }, [plan, yearlyMonthly]);
  /* sets the add-on final price*/
  useEffect(() => {
    let onlineService: number = 0;
    if (addOnOptions.onlineService && yearlyMonthly === "monthly") {
      onlineService = 1;
    } else if (addOnOptions.onlineService && yearlyMonthly === "yearly") {
      onlineService = 10;
    } else {
      onlineService = 0;
    }

    let largerStorage: number = 0;
    if (addOnOptions.largerStorage && yearlyMonthly === "monthly") {
      largerStorage = 2;
    } else if (addOnOptions.largerStorage && yearlyMonthly === "yearly") {
      largerStorage = 20;
    } else {
      largerStorage = 0;
    }

    let customizableProfile: number = 0;
    if (addOnOptions.customizableProfile && yearlyMonthly === "monthly") {
      customizableProfile = 2;
    } else if (addOnOptions.customizableProfile && yearlyMonthly === "yearly") {
      customizableProfile = 20;
    } else {
      customizableProfile = 0;
    }

    let finalAddOnPrice = onlineService + largerStorage + customizableProfile;
    setAddOnsPrice(finalAddOnPrice);
  }, [addOnOptions, yearlyMonthly]);

  /* controls the page height */
  useEffect(() => {
    setPageHeight(window.innerHeight);
    setPageWidth(window.innerWidth);
  }, []);
  window.addEventListener("resize", () => {
    setPageHeight(window.innerHeight);
  });
  window.addEventListener("resize", () => {
    setPageWidth(window.innerWidth);
  });

  function validatePersonalInfo() {
    if (name.trim() !== "") {
      setPersonalInfoValidation((prev) => ({ ...prev, name: true }));
    } else {
      setPersonalInfoValidation((prev) => ({ ...prev, name: false }));
    }

    if (email.trim() !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setPersonalInfoValidation((prev) => ({ ...prev, email: true }));
    } else {
      setPersonalInfoValidation((prev) => ({ ...prev, email: "empty" }));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.trim() !== "") {
      setPersonalInfoValidation((prev) => ({ ...prev, email: "invalid" }));
    }

    if (
      phoneNumber.trim() !== "" &&
      phoneNumber.length > 8 &&
      /^\+?\(?\d{1,3}\)?(?:[\s-]?\(?\d{2,6}\)?){2,6}$/.test(phoneNumber)
    ) {
      setPersonalInfoValidation((prev) => ({ ...prev, phoneNumber: true }));
    } else {
      setPersonalInfoValidation((prev) => ({ ...prev, phoneNumber: "empty" }));
    }

    if (
      phoneNumber.trim() !== "" &&
      !/^\+?\(?\d{1,3}\)?(?:[\s-]?\(?\d{2,6}\)?){2,6}$/.test(phoneNumber)
    ) {
      setPersonalInfoValidation((prev) => ({
        ...prev,
        phoneNumber: "invalid",
      }));
    }
  }

  useEffect(() => {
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
      setPageIndex(1);
    }
  }, [personalInfoValidation]);

  const pages: Record<number, React.ReactElement> = {
    0: (
      <PersonalInfo
        personalInfoValidation={personalInfoValidation}
        setName={setName}
        setEmail={setEmail}
        setPhoneNumber={setPhoneNumber}
        name={name}
        email={email}
        phoneNumber={phoneNumber}
      />
    ),
    1: (
      <SelectPlan
        plan={plan}
        setPlan={setPlan}
        yearlyMonthly={yearlyMonthly}
        setYearlyMonthly={setYearlyMonthly}
      />
    ),
    2: (
      <AddOns
        yearlyMonthly={yearlyMonthly}
        addOnOptions={addOnOptions}
        setAddOnOptions={setAddOnOptions}
      />
    ),
    3: (
      <FinishingUp
        setPageIndex={setPageIndex}
        plan={plan}
        yearlyMonthly={yearlyMonthly}
        addOnOptions={addOnOptions}
        planValue={planValue}
        addOnsPrice={addOnsPrice}
      />
    ),
    4: <ThankYou />,
    5: (
      <NextBackButtons
        validatePersonalInfo={validatePersonalInfo}
        pageIndex={pageIndex}
        setPageIndex={setPageIndex}
        personalInfoValidation={personalInfoValidation}
      />
    ),
  };

  return (
    <>
      <main
        className={`lg:p-4 bg-white rounded-2xl w-5xl lg:mx-auto lg:my-10 lg:grid lg:grid-cols-[1fr_3fr] ${
          pageHeight !== null &&
          pageHeight > 900 &&
          pageWidth !== null &&
          pageWidth > 1024 &&
          "absolute top-1/2 left-1/2 -translate-1/2 my-0!"
        }`}
      >
        <Sidebar setPageIndex={setPageIndex} pageIndex={pageIndex} />
        <div className="lg:px-25 lg:py-10 flex flex-col justify-between max-lg:w-[calc(100vw-40px)] max-lg:absolute max-lg:right-1/2 max-lg:left-1/2 max-lg:-translate-x-1/2 max-lg:mt-28 ">
          <div className="max-lg:bg-white max-lg:rounded-lg max-lg:mb-30 max-lg:shadow-xl h-full">
            {pages[pageIndex]}
          </div>
          {pageWidth !== null &&
            pageWidth >= 1024 &&
            pageIndex !== 4 &&
            pages[5]}
        </div>
      </main>

      {pageWidth !== null && pageWidth < 1024 && pageIndex !== 4 && pages[5]}
    </>
  );
}

export default App;
