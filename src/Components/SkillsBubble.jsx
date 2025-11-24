function SkillsBubble(props) {
  const myStyle = {
    position: "relative",
    borderRadius: "50%",
    backgroundColor: "#2f32f752",
    width: "5em",
    aspectRatio: "1/1",
    color: "white",
    fontSize: "1em",
    display: "flex",
    justifyItems: "center",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
  };
  const containerStyle = {
    width: "80vw",
    aspectRatio: "1/1",
    margin: "10vh 10vw",
  };
  const blurredBgStyle = {
    position: "absolute",
    borderRadius: "50%",
    inset: 0,
    backgroundColor: "blue",
    filter: "blur(10px)",
    zIndex: 0,
  };
  const textStyle = {
    fontSize: "1em",
    position: "relative",
    zIndex: "1",
  };
  return (
    <div style={containerStyle}>
      <div style={myStyle}>
        <div style={blurredBgStyle}></div>
        <h1 style={textStyle}>{props.text}</h1>
      </div>
    </div>
  );
}

export default SkillsBubble;
