import React from "react";
import Hero from "../../components/Hero/Hero.jsx";
import styles from "./Screen.module.css";
import FeaturesScreen from "./components/FeaturesScreen/FeaturesScreen.jsx";
import DiagnosticScreen from "./components/DiagnosticScreen/DiagnosticScreen.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { screenFaq, heroTexts, relatedServicesContent } from "./screen.data.js";

const Screen = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesScreen />
      <DiagnosticScreen />
      <Faq items={screenFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Screen;
