import React from "react";
import styles from "./Liquid.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesLiquid from "./components/FeaturesLiquid/FeaturesLiquid.jsx";
import DiagnosticLiquid from "./components/DiagnosticLiquid/DiagnosticLiquid.jsx";
import Faq from "../../components/Faq/Faq";
import { liquidFaq, heroTexts, relatedServicesContent } from "./liquid.data";

const Liquid = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesLiquid />
      <DiagnosticLiquid />
      {/* <FaqLiquid /> */}

      <Faq items={liquidFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Liquid;
