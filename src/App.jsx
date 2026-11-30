import developer from "./assets/developer.svg";
import react from "./assets/react.svg";
import Image from "./components/Image";
import "./App.css";

function App() {
  return (
    <>
      <Image src={react} alt="Logo React" />
      <Image src={developer} alt="Web Developer" />
    </>
  )
}

export default App;