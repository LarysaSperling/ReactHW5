import styles from "./styles.module.css";

export default function SocialButton({
  icon,
  alt,
  scale = 1,
  offsetY = 0,
}) {
  return (
    <div className={styles.btn}>
      <img
        src={icon}
        alt={alt}
        className={styles.icon}
        style={{
          transform: `
            scale(${scale})
            translateY(${offsetY}px)
          `,
          transformOrigin: "center",
        }}
      />
    </div>
  );
}








