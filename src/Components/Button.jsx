function Button(props) {
  const buttonStyle = {
    borderRadius: "30px",
    width: props.width,
    height: props.height,
    backgroundColor: props.bgColor,
    border: "1px solid #ffffff7a",
    position: "relative",
    top: props.top,
    right: props.right,
    bottom: props.bottom,
    left: props.left,
    fontSize: props.fontSize,
    lineHeight: props.height,
    color: props.color,
    fontWeight: "600",
  };
  return <button style={buttonStyle}>{props.value}</button>;
}

export default Button;
