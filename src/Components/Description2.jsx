function Description2(props) {
  const containerStyle = {
    display: "flex",
    justifyContent: "space-around",
    justifyItems: "center",
    alignContent: "center",
    alignItems: "center",
    borderRadius: "30px",
    width: props.width || "30%",
    margin: "10vh 10% 0 auto",
    aspectRatio: props.aspectRatio || "1/1",
    height: props.height,
    backgroundColor: props.backgroundColor || "rgba(92, 26, 26, 0.2)",
    fontSize: props.fontSize,
  };
  const listStyle = {
    color: "white",
    padding: "1.5em",
  };
  return (
    <div style={containerStyle}>
      <ul style={listStyle}>
        <li>Egyedi, modern design</li>
        <li>Reszponzív minden eszközre</li>
        <li>Gyors betöltés & SEO alapok</li>
        <li>Támogatás és karbantartás</li>
      </ul>
    </div>
  );
}
export default Description2;
