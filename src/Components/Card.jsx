function Card(props) {
  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: "20px",
    maxWidth: "70%",
    backdropFilter: "blur(10px)",
    border: "2px solid rgba(244, 153, 216, 0.2)",
    boxShadow: "12px 12px 12px rgba(0, 0, 0, 0.5)",
    width: "calc(100%/4 - 4%)" /*Number of Cards*/,
    aspectRatio: "2/3",
    transform: `translateY(${props.translateY})`,
  };
  return <div style={cardStyle}></div>;
}

export default Card;
