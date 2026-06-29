import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FAQS } from "../../landing.data";
import styles from "./FAQ.module.scss";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={styles.section} id="faq">
      <div className={styles.inner}>
        {/* Left side */}
        <div className={`${styles.aside} reveal`}>
          <span className={styles.tag}>FAQ</span>
          <h2 className={styles.title}>Questions you're probably asking</h2>
          <p className={styles.sub}>
            Can't find what you're looking for? Our team is happy to help.
          </p>
          <a href="mailto:hello@divcode.io" className={styles.contact}>
            Contact us <ArrowRight size={15} />
          </a>
        </div>

        {/* Accordion */}
        <div className={`${styles.list} reveal`}>
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className={styles.item}>
              <button
                className={styles.trigger}
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {q}
                <span className={styles.icon} aria-hidden="true">+</span>
              </button>
              <div className={`${styles.answer}${open === i ? ` ${styles.open}` : ""}`}>
                <p>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
