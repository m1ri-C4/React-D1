import developer from "./assets/developer.svg";
import react from "./assets/react.svg";
import Image from "./components/Image";
import Button from "./components/Button";
import "./App.css";

function App() {
  return (
    <>
      
        <Button className="btn" text="Sono un button" />
        <Image src={react} alt="Logo React" buttonText="Sono un button collegato alle immagini" />
        <Image src={developer} alt="Web Developer" buttonText="Sono un button collegato alle immagini" />
        <Button className="btn" text="Sono un nuovo button, sto altrove" />
     
    </>
  )
}

export default App;