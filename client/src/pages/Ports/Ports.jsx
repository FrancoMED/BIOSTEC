import React from "react";
import styles from "./Ports.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesPorts from "./components/FeaturesPorts/FeaturesPorts.jsx";
import DiagnosticPorts from "./components/DiagnosticPorts/DiagnosticPorts.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { portsFaq, heroTexts, relatedServicesContent } from "./ports.data.js";

const Ports = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesPorts />
      <DiagnosticPorts />
      <Faq items={portsFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Ports;
