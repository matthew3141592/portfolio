import { useState } from "react";
import styles from "../Styles/AskOffer.module.css";
import Button from "./Button.jsx";
function AskOffer(props) {
  const [inputs, setInputs] = useState({});
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };
  function handleSubmit(e) {
    e.preventDefault();
    alert(
      `You have submitted the form. Name: ${inputs.name}, Email: ${inputs.email}, Password: ${inputs.password}`
    );
  }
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
    transform: `translateY(${props.translateY})`,
  };
  return (
    <div className={styles.container} style={containerStyle}>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          name="name"
          id="nameInput"
          type="text"
          value={inputs.name || ""}
          onChange={handleChange}
        />
        <input
          placeholder="Email"
          name="email"
          id="emailInput"
          type="text"
          value={inputs.email}
          onChange={handleChange}
        />
        <input
          placeholder="Telefonszám"
          name="mobileNumber"
          id="mobileNumberInput"
          type="text"
          value={inputs.mobileNumber}
          onChange={handleChange}
        />
        <textarea placeholder="Leírás"></textarea>
        <input
          type="submit"
          className={styles.signupButton}
          value="Elküldés"
          style={{ border: "none" }}
        />
      </form>
    </div>
  );
}

export default AskOffer;
