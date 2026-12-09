import React from "react";
import styles from "./Keyboard.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import DiagnosticKeyboard from "./components/DiagnosticKeyboard/DiagnosticKeyboard.jsx";
import FeaturesKeyboard from "./components/FeaturesKeyboard/FeaturesKeyboard.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import {
  keyboardFaq,
  heroTexts,
  relatedServicesContent,
} from "./keyboard.data.js";

const Keyboard = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesKeyboard />
      <DiagnosticKeyboard />
      <Faq items={keyboardFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Keyboard;
