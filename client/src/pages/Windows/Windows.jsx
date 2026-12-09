import React from "react";
import styles from "./Windows.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesWindows from "./components/FeaturesWindows/FeaturesWindows.jsx";
import DiagnosticWindows from "./components/DiagnosticWindows/DiagnosticWindows.jsx";
import Backup from "./components/Backup/Backup.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import {
  windowsFaq,
  heroTexts,
  relatedServicesContent,
} from "./windows.data.js";

const Windows = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesWindows />
      <DiagnosticWindows />
      <Backup />
      <Faq items={windowsFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Windows;
