import React, { use } from "react";
import PricingCard from "../components/PricingCard/PricingCard";

const PricingOptions = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  console.log(pricingData);
  return (
    <div className="mt-25 md:mt-30">
      <h2 className="text-center mt-5 mb-10">Get our Membership</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center mx-auto gap-10 w-11/12">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing} />
        ))}
      </div>
    </div>
  );
};

export default PricingOptions;
