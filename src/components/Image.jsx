import Button from "./Button";

function Image(props) {
    return (
        <div className="image-container">
            <img className="custom-image"
                src={props.src} alt={props.alt} />
            <Button text={props.buttonText} />
        </div>
    );
}

export default Image;