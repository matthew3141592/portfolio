import styles from "../Styles/Background.module.css";
function Background() {
  const bgStyle = {
    position: "fixed",
    backgroundRepeat: "no-repeat",
    zIndex: "-10",
    width: "100%",
    height: "100%",
    backgroundImage:
      "radial-gradient(circle,rgba(109, 25, 158, 1) 0%, rgba(89, 52, 153, 1) 50%, rgba(88, 20, 112, 1) 100%)",
  };
  return <div className={styles.smoothGradient}></div>;
}

export default Background;
