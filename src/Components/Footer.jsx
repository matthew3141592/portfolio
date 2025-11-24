function Footer() {
  const styles = {
    container: {
      width: "100%",
      margin: "10vh auto",
      backgroundColor: "black",
      paddingBottom: "2em",
    },
    li: {
      width: "100%",
      display: "flex",
      placeItems: "center",
      placeContent: "center",
    },
    listStyle: {
      listStyleType: "none",
      width: "80%",
      margin: "0 auto",
      color: "white",
      display: "flex",
      flexWrap: "wrap",
      gap: "0.25em",
      fontWeight: "600",
      justifyItems: "center",
      justifyContent: "center",
      alignItems: "center",
      alignContent: "center",
    },
    list2Style: {
      listStyleType: "none",
      width: "100%",
      margin: "5vh auto 0 auto",
      color: "white",
      display: "flex",
      gap: "2em",
      justifyItems: "center",
      justifyContent: "center",
      alignItems: "center",
      alignContent: "center",
    },
  };
  return (
    <div style={styles.container}>
      <ul style={styles.listStyle}>
        <li style={styles.listStyle}>
          <ul style={styles.list2Style}>
            <li>GYIK</li>
            <li>Elérhetőségek</li>
            <li>Cégadatok</li>
          </ul>
        </li>
        <li style={styles.li}>Adatvédelmi nyilatkozat</li>
        <li style={styles.li}>
          © 2025 Nagy Norbert E.V. Minden jog fenntartva.
        </li>
      </ul>
    </div>
  );
}

export default Footer;
