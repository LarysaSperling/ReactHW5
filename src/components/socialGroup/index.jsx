import styles from "./styles.module.css";
import SocialButton from "../socialButton";

import appleGreen from "../../assets/apple-green.svg";
import appleBlue from "../../assets/apple-blue.svg";

import googleGreen from "../../assets/google-green.svg";
import googleBlue from "../../assets/google-blue.svg";

import xGreen from "../../assets/x-green.svg";
import xBlue from "../../assets/x-blue.svg";

export default function SocialGroup({ active = "none" }) {
  const blueScale = 1.8;   
  const blueOffset = 14;  

  return (
    <div className={styles.group}>
      
      <SocialButton
        icon={active === "apple" ? appleBlue : appleGreen}
        alt="Apple"
        scale={active === "apple" ? blueScale : 1}
        offsetY={active === "apple" ? blueOffset : 0}
      />

      <SocialButton
        icon={active === "google" ? googleBlue : googleGreen}
        alt="Google"
        scale={active === "google" ? blueScale : 1}
        offsetY={active === "google" ? blueOffset : 0}
      />

      <SocialButton
        icon={active === "x" ? xBlue : xGreen}
        alt="X"
        scale={active === "x" ? blueScale : 1}
        offsetY={active === "x" ? blueOffset : 0}
      />

    </div>
  );
}





