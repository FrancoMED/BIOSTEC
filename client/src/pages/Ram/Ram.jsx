import React from "react";
import styles from "./Ram.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesRam from "./components/FeaturesRam/FeaturesRam.jsx";
import DiagnosticRam from "./components/DiagnosticRam/DiagnosticRam.jsx";
import CompatibilityRam from "./components/CompatibilityRam/CompatibilityRam.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { ramFaq, heroTexts, relatedServicesContent } from "./ram.data.js";

const Ram = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesRam />
      <DiagnosticRam />
      <CompatibilityRam />
      <Faq items={ramFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Ram;
