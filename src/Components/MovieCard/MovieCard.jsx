import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const genres = movie?.genres ?? [];
  const posterUrl = movie?.poster_path
    ? movie.poster_path.startsWith("http")
      ? movie.poster_path
      : `${IMAGE_BASE}${movie.poster_path}`
    : "";

  return (
    <div className={styles.cardWrapper}>
      {/* poster image */}
      <img className={styles.poster} src={posterUrl} alt={movie?.title ?? movie?.name ?? "Movie poster"} />

      {/* hover card */}
      <div className={styles.hoverCard}>
        {/* image */}
        <img className={styles.hoverImage} src={posterUrl} alt={movie?.title ?? movie?.name ?? "Movie poster"} />

        {/* badge */}
        <div className={styles.badge}>{movie?.badge ?? "Recently added"}</div>

        {/* button row */}
        <div className={styles.buttonRow}>
          <FaCirclePlay className={styles.circleButton}  size={40}  color="white"/>
          <BsPlusCircle className={styles.circleButton} size={40}  color="white"/>
          <GoCheckCircleFill className={styles.circleButton} size={40}  color="white"/>
          <IoIosArrowDropdownCircle className={styles.circleButtonsmall} size={40} color="white"/>
        </div>
        {/* meta data row */}
        <div className={styles.metaDataRow}>
          <span className={styles.tag}>{movie?.matureRating ?? "U/A 16+"}</span>
          <span className={styles.tag}>{movie?.category ?? "Movie"}</span>
          <span className={styles.tag}>{movie?.quality ?? "HD"}</span>
        </div>

              {/* general */}
              <div className={styles.genres}>
                  {genres.map((g, index) => {
                      return (<span key={index}>{g}{index < genres.length - 1 && <span className={styles.dot}>. </span>}</span>
                      
                      );
                  })}
              </div>
      </div>
    </div>
  );
}

export default MovieCard;
