import { useEffect } from "react";

interface PersonalInfo {
  personalInfoValidation: {
    name: boolean | string;
    email: boolean | string;
    phoneNumber: boolean | string;
  };
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  setName: React.Dispatch<React.SetStateAction<string>>;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  name: string;
  phoneNumber: string;
}

export default function PersonalInfo({
  personalInfoValidation,
  setEmail,
  setName,
  setPhoneNumber,
  email,
  name,
  phoneNumber,
}: PersonalInfo) {
  useEffect(() => {
    let personalInfoTemp: {
      name: string;
      email: string;
      phoneNumber: string;
    } = {
      name: name,
      email: email,
      phoneNumber: phoneNumber,
    };

    localStorage.setItem("personalInfo", JSON.stringify(personalInfoTemp));
  }, [email, name, phoneNumber]);

  return (
    <div className="max-lg:px-7 max-lg:pt-10 max-lg:pb-7">
      <h2 className="text-4xl font-bold text-blue-950 mb-2 max-lg:text-3xl">
        Personal Info
      </h2>
      <p className="text-grey-500 mb-9 text-[1.1rem] max-lg:mb-5 max-lg:text-[1.2rem]">
        Please provide your name, email adress and phone number.
      </p>

      <form className="flex flex-col">
        <div className="flex justify-between">
          <label htmlFor="name" className="text-blue-700 pb-2 max-lg:pb-1">
            Name
          </label>
          {personalInfoValidation.name ? (
            ""
          ) : (
            <p className="text-red-500 font-medium">This field is required</p>
          )}
        </div>
        <input
          onChange={(e) => {
            setName(e.target.value);
          }}
          value={name}
          type="text"
          name="name"
          id="name"
          className={`border-2 border-purple-200 rounded-lg p-3 text-blue-950 focus:outline-none focus:border-purple-600 placeholder:text-grey-500 font-medium mb-6 transition ${
            personalInfoValidation.name ? "" : "border-red-500!"
          } max-lg:mb-3`}
          placeholder="e.g. Stephen King"
        />

        <div className="flex justify-between items-center">
          <label htmlFor="name" className="text-blue-700 pb-2 max-lg:pb-1">
            Email Adress
          </label>
          {personalInfoValidation.email === "empty" && (
            <p className="text-red-500 font-medium">This field is required</p>
          )}

          {personalInfoValidation.email === "invalid" && (
            <p className="text-red-500 font-medium max-sm:text-[0.8rem]">
              Please, enter a valid email adress
            </p>
          )}
        </div>
        <input
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
          type="email"
          name="name"
          id="name"
          className={`border-2 border-purple-200 rounded-lg p-3 text-blue-950 focus:outline-none focus:border-purple-600 placeholder:text-grey-500 font-medium mb-6 transition ${
            personalInfoValidation.email === "empty" && "border-red-500!"
          } ${
            personalInfoValidation.email === "invalid" && "border-red-500!"
          } max-lg:mb-3`}
          placeholder="e.g. stephenking@lorem.com"
        />

        <div className="flex justify-between items-center">
          <label htmlFor="name" className="text-blue-700 pb-2 max-lg:pb-1">
            Phone Number
          </label>
          {personalInfoValidation.phoneNumber === "empty" && (
            <p className="text-red-500 font-medium">This field is required</p>
          )}
          {personalInfoValidation.phoneNumber === "invalid" && (
            <p className="text-red-500 font-medium max-sm:text-[0.8rem]">
              Please, enter a valid phone number
            </p>
          )}
        </div>
        <input
          onChange={(e) => {
            setPhoneNumber(e.target.value);
          }}
          value={phoneNumber}
          type="tel"
          name="name"
          id="name"
          className={`border-2 border-purple-200 rounded-lg p-3 text-blue-950 focus:outline-none focus:border-purple-600 placeholder:text-grey-500 font-medium mb-6 transition ${
            personalInfoValidation.phoneNumber === "empty" && "border-red-500!"
          } ${
            personalInfoValidation.phoneNumber === "invalid" &&
            "border-red-500!"
          }`}
          placeholder="e.g. +1 234 567 890"
        />
      </form>
    </div>
  );
}
