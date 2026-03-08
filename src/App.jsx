import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./components/DaisyNav/DaisyNav";
import Navbar from "./components/Navbar/Navbar";
import PricingOptions from "./PricingOptions/PricingOptions";
import ResultsCharts from "./components/ResultsChart/ResultsCharts";

const pricingPromise = fetch("pricingData.json").then((res) => res.json());

function App() {
  return (
    <>
      <Navbar />
      {/* <DaisyNav /> */}
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        }
      >
        <PricingOptions pricingPromise={pricingPromise} />
      </Suspense>
      <div className="my-10">
        <ResultsCharts/>
      </div>
    </>
  );
}

export default App;
