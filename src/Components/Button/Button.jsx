


function Button({text, className = "", arrow = false}){

    return(
        <button className={`custom-btn ${className}`}>
            {text}

            {arrow && <span className="btn-arrow">→</span>}
        </button>
    )
}

export default Button