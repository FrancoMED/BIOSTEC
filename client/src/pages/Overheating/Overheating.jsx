import React from "react";
import styles from "./Overheating.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesOverheating from "./components/FeaturesOverheating/FeaturesOverheating.jsx";
import DiagnosticOverheating from "./components/DiagnosticOverheating/DiagnosticOverheating.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import {
  overheatingFaq,
  heroTexts,
  relatedServicesContent,
} from "./overheating.data.js";

const Overheating = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesOverheating />
      <DiagnosticOverheating />
      <Faq items={overheatingFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Overheating;
