import React from "react";
import styles from "./Drivers.module.css";
import Hero from "../../components/Hero/Hero.jsx";
import RelatedServices from "../../components/RelatedServices/RelatedServices.jsx";
import FeaturesDrivers from "./components/FeaturesDrivers/FeaturesDrivers.jsx";
import DiagnosticDrivers from "./components/DiagnosticDrivers/DiagnosticDrivers.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import {
  driversFaq,
  heroTexts,
  relatedServicesContent,
} from "./drivers.data.js";

const Drivers = () => {
  return (
    <div class={styles.lp_wrapper}>
      <Hero props={heroTexts} />
      <FeaturesDrivers />
      <DiagnosticDrivers />
      <Faq items={driversFaq} />
      <RelatedServices props={relatedServicesContent} />
    </div>
  );
};

export default Drivers;
