import Header from "./companent/Header/Header";
import ProductList from "./companent/ProductList/ProductList";
import Review from "./companent/Review/Review";


export default function App() {

  const cinema = {
    name: "Cinema Plus",
    address: "28 Nizami Street, Baku",
    rating: 4.7,
    movies: [
      {
        id: 1,
        name: "Interstellar",
        genre: "Sci-Fi",
        rejissor: "Christopher Nolan",
        imdb: 8.7,
        finance: 10,
        description:
          "A team of astronauts travels through a wormhole in search of a new home for humanity.",
        img: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      },
      {
        id: 2,
        name: "The Godfather",
        genre: "Crime",
        rejissor: "Francis Ford Coppola",
        imdb: 9.2,
        finance: 8,
        description:
          "The aging head of a mafia dynasty hands control of his empire to his reluctant son.",
        img: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      },
      {
        id: 3,
        name: "Inception",
        genre: "Thriller",
        rejissor: "Christopher Nolan",
        imdb: 8.8,
        finance: 12,
        description:
          "A thief who steals secrets through dreams is given one last job: planting an idea in a target's mind.",
        img: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
      },
    ],
    reviews: [
      {
        id: 1,
        username: "Elgun Q.",
        comment: "Amazing sound and picture quality, and the seats are very comfortable.",
        star: "⭐️⭐⭐⭐⭐"
      },
      {
        id: 2,
        username: "Hakuna M.",
        comment: "The staff is friendly, but the popcorn line was a bit too long.",
        star: "⭐️⭐⭐⭐"
      },
      {
        id: 3,
        username: "John D.",
        comment: "We went with the whole family and loved it. Highly recommended!",
        star: "⭐️⭐⭐⭐⭐"
      },
    ],
  };


  return (
    <div>
      <Header cinema={cinema} />

      <section className="product-list">
        {cinema.movies.map((movie) => (
          <ProductList
            key={movie.id}
            movie={movie} />
        ))}
      </section>


      {/* <h2 className="review__title">Cinema haqqinda feedbacklər</h2> */}

      <div className="reviews">
        {cinema.reviews.map((r) => (
          <Review key={r.id} review={r} />
        ))}
      </div>




    </div>
  )
}
