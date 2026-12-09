import React from "react";
import styles from "./Discs.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesDiscs from "./components/FeaturesDiscs/FeaturesDiscs.jsx";
import DiagnosticDiscs from "./components/DiagnosticDiscs/DiagnosticDiscs.jsx";
import Faq from "../../components/Faq/Faq";
import { discsFaq, heroTexts, relatedServicesContent } from "./discs.data.js";

const Discs = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesDiscs />
      <DiagnosticDiscs />
      <Faq items={discsFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Discs;
