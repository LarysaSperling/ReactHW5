import styles from "./styles.module.css";
import SocialGroup from "../socialGroup";
import spotifyLogo from "../../assets/spotify.svg";

export default function LoginCard({ active = "none" }) {
  return (
    <div className={styles.card}>
      <img src={spotifyLogo} className={styles.logo} alt="Spotify" />

      <h1 className={styles.title}>LIFE IS WASTED ON THE LIVING</h1>
      <p className={styles.subtitle}>Sign in with</p>

      <SocialGroup active={active} />
    </div>
  );
}


