function Button() {
        function handleClick() {
        alert("Hello from React!");
    }

    return (
        <div className="btn">
            <button onClick={handleClick}>
                Click Me
            </button>
        </div>
    )
}
export default Button;