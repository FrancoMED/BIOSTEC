import React from "react";
import styles from "./Start.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesStart from "./components/FeaturesStart/FeaturesStart.jsx";
import Symptoms from "./components/Symptoms/Symptoms.jsx";
import DiagnosticStart from "./components/DiagnosticStart/DiagnosticStart.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { startFaq, heroTexts, relatedServicesContent } from "./start.data.js";

const Start = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesStart />
      <Symptoms />
      <DiagnosticStart />
      <Faq items={startFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Start;
