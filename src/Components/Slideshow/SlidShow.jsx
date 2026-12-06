import styles from "./SlideShow.module.css";
import MovieCard from "../MovieCard/MovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

function SlidShow({ title, movies }) {
  return (
    <section className={styles.slideshow}>
      <h2>{title}</h2>
      <div className={styles.Row}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={10}
          slidesPerView={1.4}
          breakpoints={{
            480: { slidesPerView: 2.2, spaceBetween: 8 },
            640: { slidesPerView: 3.2, spaceBetween: 10 },
            1024: { slidesPerView: 5.8, spaceBetween: 10 },
          }}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SlidShow;
