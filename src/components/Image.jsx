function Image(props) {
    return (
        <img className="custom-image"
            src={props.src} alt={props.alt} />
    );
}

export default Image;