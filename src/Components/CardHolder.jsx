import Card from "./Card";
function CardHolder() {
  const cardHolderStyle = {
    width: "75%",
    margin: "10vh auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around",
    alignContent: "center",
  };
  return (
    <div style={cardHolderStyle}>
      <Card></Card>
      <Card translateY="-20px"></Card>
      <Card></Card>
      <Card></Card>
    </div>
  );
}

export default CardHolder;
