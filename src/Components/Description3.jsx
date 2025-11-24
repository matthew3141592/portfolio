function Description3(props) {
  const listStyle = {
    listStyleType: "none",
    width: "80%",
    margin: "0 auto",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "0.5em",
    placeItems: "center",
    placeContent: "center",
    fontSize: "1.25em",
    textAlign: "center",
  };
  const containerStyle = {
    display: "flex",
    justifyContent: "space-around",
    justifyItems: "center",
    alignContent: "center",
    alignItems: "center",
    borderRadius: "30px",
    width: props.width || "30%",
    // margin: "10vh 10% 0 auto",
    aspectRatio: props.aspectRatio || "1/1",
    height: props.height,
    backgroundColor: props.backgroundColor || "rgba(92, 26, 26, 0.2)",
    fontSize: props.fontSize,
    border: "1px solid #f4f4f442",
    boxShadow: "0px 3px 10px #00000091",
    ...props.styleChange,
  };
  return (
    <div className="container" style={containerStyle}>
      <ul style={listStyle}>
        {props.content.map((item, i) => (
          <li key={i} style={props.styles[i] || {}}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Description3;
