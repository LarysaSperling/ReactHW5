import styles from "./styles.module.css";
import LoginCard from "../loginCard";

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <LoginCard active="none" />
        <LoginCard active="apple" />
        <LoginCard active="google" />
        <LoginCard active="x" />
      </div>
    </div>
  );
}

