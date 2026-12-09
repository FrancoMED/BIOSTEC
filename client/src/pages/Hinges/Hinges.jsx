import React from "react";
import styles from "./Hinges.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import DiagnosticHinges from "./components/DiagnosticHinges/DiagnosticHinges.jsx";
import FeaturesHinges from "./components/FeaturesHinges/FeaturesHinges.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { hingesFaq, heroTexts, relatedServicesContent } from "./hinges.data.js";

const Hinges = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesHinges />
      <DiagnosticHinges />
      <Faq items={hingesFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Hinges;
