import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Mail, Send, Moon, Sun, KeyRound, MailCheck } from "lucide-react";
import { useTheme } from "@/modules/core/theme/useTheme";
import { Particles } from "@/modules/landing/components/Particles/Particles";
import { JellyfishMark } from "@/modules/landing/components/JellyfishMark/JellyfishMark";
import styles from "./Auth.module.scss";

export default function RecuperarContrasena() {
  const { theme, toggleTheme } = useTheme();
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden="true">
        <div className={styles.ambientGrid} />
        <div className={styles.orb} />
        <div className={styles.orb} />
        <div className={styles.orb} />
      </div>

      <div className={styles.particles}>
        <Particles count={60} />
      </div>

      <div style={{ position: "fixed", left: "50%", top: "2%", transform: "translateX(-50%)", opacity: 0.28, zIndex: 0, pointerEvents: "none" }}>
        <JellyfishMark size={480} />
      </div>

      <div className={styles.shell}>
        <div className={styles.top}>
          <Link to="/login" className={styles.back}>
            <ArrowLeft size={17} /> Back to sign in
          </Link>
          <button className={styles.themeBtn} onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.card}>
            <div className={styles.cardGlow} />

            <div className={styles.brand}>
              <div className={styles.brandMark} />
              <span className={styles.brandName}>Div<span>Code</span></span>
            </div>

            {!sent ? (
              <>
                <div className={styles.keyIcon}>
                  <KeyRound size={26} />
                </div>
                <h1 className={styles.title}>Forgot your password?</h1>
                <p className={styles.sub}>
                  No worries — enter your email and we'll send you a reset link.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="rec-email">Email</label>
                    <div className={styles.fieldWrap}>
                      <span className={styles.fieldIcon}><Mail size={17} /></span>
                      <input
                        id="rec-email"
                        className={styles.input}
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className={styles.btnPrimary}>
                    <Send size={17} /> Send reset link
                  </button>
                </form>

                <div className={styles.foot}>
                  Remembered it?{" "}
                  <Link to="/login">Back to sign in</Link>
                </div>
              </>
            ) : (
              <>
                <div className={`${styles.keyIcon} ${styles.keyIconOk}`}>
                  <MailCheck size={26} />
                </div>
                <h1 className={styles.title}>Check your inbox</h1>
                <p className={styles.sub}>
                  We sent a password reset link to<br />
                  <span className={styles.emailHighlight}>{email || "your email"}</span>
                </p>

                <Link to="/login" className={styles.btnPrimary} style={{ textDecoration: "none" }}>
                  <ArrowLeft size={17} /> Back to sign in
                </Link>

                <div className={styles.foot}>
                  Didn't get it?{" "}
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); setSent(false); }}
                  >
                    Try another email
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
