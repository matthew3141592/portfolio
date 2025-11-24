import "./App.css";
import Nav from "./Components/Nav.jsx";
import CardHolder from "./Components/CardHolder.jsx";
import Background from "./Components/Background.jsx";
import Description from "./Components/Description.jsx";
import Description2 from "./Components/Description2.jsx";
import Description3 from "./Components/Description3.jsx";
import AskOffer from "./Components/AskOffer.jsx";
import Footer from "./Components/Footer.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  const features1 = [
    "Keressen E-mailen!",
    "Kérdéseit írja meg a",
    "dev.kapcsolat@gmail.com",
    "E-mail címre és felvesszük önnel a kapcsolatot amint lehetséges",
  ];
  const features2 = [
    "Hívjon telefonon!",
    "Ha egyeztetni szeretne telefonon, akkor hívjon a következő számon:",
    "+36 20 322 6541",
    "8-24 óráig a hét minden napján",
  ];

  return (
    <>
      <BrowserRouter>
        <Background></Background>
        <Nav></Nav>
        <Routes>
          <Route
            path="/home"
            element={
              <div>
                <div style={{ display: "flex" }}>
                  <Description></Description>
                  <Description2 fontSize="1.7em"></Description2>
                </div>
              </div>
            }
          ></Route>
          <Route
            path="/szolgáltatások"
            element={
              <>
                <CardHolder></CardHolder>
              </>
            }
          ></Route>
          <Route
            path="/work"
            element={
              <div>
                <h1>Work</h1>
              </div>
            }
          ></Route>
          <Route
            path="/kapcsolat"
            element={
              <div
                style={{
                  display: "flex",
                  placeContent: "center",
                  placeItems: "center",
                  gap: "1em",
                  marginTop: "10vh",
                }}
              >
                <Description3
                  content={features1}
                  styles={{
                    0: { fontWeight: "bold", fontSize: "1.5em" },
                    2: { color: "gray" },
                  }}
                ></Description3>
                <AskOffer translateY="-2em"></AskOffer>
                <Description3
                  content={features2}
                  styles={{
                    0: { fontWeight: "bold", fontSize: "1.5em" },
                    2: { color: "gray", borderBottom: "2px solid gray" },
                  }}
                ></Description3>
              </div>
            }
          ></Route>
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}

export default App;

// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
