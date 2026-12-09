import { useState } from "react";
import styles from "./Faq.module.css";

function Chevron() {
  return (
    <svg
      className={styles.chevron}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const Faq = ({
  title = "Preguntas frecuentes",
  items,
  allowMultiple = false,
}) => {
  const [open, setOpen] = useState(() => new Set());

  const toggle = (index) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className={styles.faq}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.list}>
        {items.map(({ question, answer }, i) => {
          const isOpen = open.has(i);
          return (
            <div key={question} className={styles.item}>
              <h3 className={styles.heading}>
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span className={styles.question}>{question}</span>
                  <Chevron />
                </button>
              </h3>

              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-trigger-${i}`}
                className={`${styles.panel} ${isOpen ? styles.open : ""}`}
              >
                <div className={styles.panelInner}>
                  <p className={styles.answer}>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;
