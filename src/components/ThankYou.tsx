export default function ThankYou() {
  return (
    <div className="flex flex-col items-center justify-center h-full max-sm:px-7 max-lg:py-22 max-lg:px-30">
      <img
        src="images/icon-thank-you.svg"
        alt="Thank You"
        className="w-20 mb-10 max-sm:w-15 max-sm:mb-7"
      />
      <p className="text-3xl text-blue-950 font-semibold mb-3 max-sm:text-[1.5rem]">
        Thank You!
      </p>
      <p className="text-center text-grey-500 text-[1.07rem]">
        Thanks for confirming your subscription! We hope you have fun using our
        plataform. If you ever need support, please feel free to email us at
        support@loregaming.com.
      </p>
    </div>
  );
}
