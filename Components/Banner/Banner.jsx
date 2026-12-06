import Netflixbannerimage from "../../assets/image/logo.png";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import { useEffect, useState } from "react";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/requistUrls";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";
function Banner() {
  const [bannerImage, setBannerImage] = useState(null);

  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchNetflixOriginals);
        const results = request.data.results;

        if (results.length > 0) {
          setBannerImage(
            results[Math.floor(Math.random() * results.length)],
          );
        }
      } catch (error) {
        console.error("Failed to fetch banner:", error);
      }
    }

    fetchBannerImage();
  }, []);


  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundImage: bannerImage?.backdrop_path
          ? `url("${BANNER_BASE}${bannerImage.backdrop_path}")`
          : undefined,
      }}
    >
      <div className={styles.contents}>
        {/* netflix banner */}
        <img
          className={styles.bannerImage}
          src={Netflixbannerimage}
          alt="Netflix logo"
        />
        {/*title  */}
        <h1 className={styles.title}>
          {bannerImage?.title || bannerImage?.name || bannerImage?.original_name}
        </h1>
        {/* description */}
        <h1 className={styles.description}>
          {truncate(bannerImage?.overview, 120)}
        </h1>
        {/* buttons */}
        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>
          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
      </div>

      {/* fading */}
      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;
