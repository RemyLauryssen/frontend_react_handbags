// eslint-disable-next-line react/prop-types
function Button({description, isDisabled}) {
    return (
        <button
            onClick={() => console.log(description)}
            disabled={isDisabled}
        >
            {description}
        </button>
    );
}

export default Button;