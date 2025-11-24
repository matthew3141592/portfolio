import Button from "./Button";
import { Link } from "react-router-dom";
function Description() {
  const containerStyle = {
    width: "40%",
    margin: "10vh auto 0 10%",
  };
  const headingStyle = {
    fontSize: "2.65em",
    color: "white",
  };
  const paragraphStyle = {
    fontSize: "2em",
    color: "white",
    margin: "3vh 0 0 0",
  };
  const buttonContainerStyle = {
    position: "absolute",
  };
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>
        Legyen a te weboldalad ami megfogja az ügyfelek szemét
      </h2>
      <p style={paragraphStyle}>
        Design, fejlesztés, SEO egy kézből - gyorsan és megfizethetően
      </p>
      <div style={buttonContainerStyle}>
        <Link to="/kapcsolat">
          <Button
            width="12em"
            height="2.5em"
            bgColor="#eb1111ff"
            top="1.25em"
            value="Kérjen Ajánlatot"
            fontSize="1.5em"
            color="white"
          ></Button>
        </Link>
        <Link to="/szolgáltatások">
          <Button
            width="10em"
            height="2.5em"
            bgColor="#ffffff01"
            top="1.25em"
            left="1em"
            value="Szolgáltatásaink"
            fontSize="1.5em"
            color="white"
          ></Button>
        </Link>
      </div>
    </div>
  );
}

export default Description;
