import "./ProductList.css";

export default function ProductList({ movie }) {
    return (
        <div className="product">
            <div className="circle">
                <img src={movie.img} alt={movie.name} />
                <div className="badge">
                    <span>{movie.imdb}</span>
                    <span>{movie.finance}$</span>
                </div>
            </div>
            <h2>{movie.name}</h2>
            <h4>{movie.genre}, {movie.rejissor}</h4>
            <p>{movie.description}</p>
        </div>
    );
}