import styles from './DisplayRow.module.css'
import { useEffect, useState } from 'react'
import SlidShow from '../Slideshow/SlidShow'
import { movieInstance } from '../../Utility/MovieInstance'
import requests from '../../Utility/requistUrls'

function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRatedMovies: [],
    actionMovies: [],
    comedyMovies: [],
    horrorMovies: [],
    romanceMovies: [],
    documentaries: [],
  })

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [
          trendingRes,
          netflixRes,
          topRatedRes,
          actionRes,
          comedyRes,
          horrorRes,
          romanceRes,
          documentaryRes,
        ] = await Promise.all([
          movieInstance.get(requests.fetchTrending),
          movieInstance.get(requests.fetchNetflixOriginals),
          movieInstance.get(requests.fetchTopRatedMovies),
          movieInstance.get(requests.fetchActionMovies),
          movieInstance.get(requests.fetchComedyMovies),
          movieInstance.get(requests.fetchHorrorMovies),
          movieInstance.get(requests.fetchRomanceMovies),
          movieInstance.get(requests.fetchDocumentaries),
        ]);

        setMovies({
          trending: trendingRes.data.results,
          netflixOriginals: netflixRes.data.results,
          topRatedMovies: topRatedRes.data.results,
          actionMovies: actionRes.data.results,
          comedyMovies: comedyRes.data.results,
          horrorMovies: horrorRes.data.results,
          romanceMovies: romanceRes.data.results,
          documentaries: documentaryRes.data.results,
        })
      } catch (error) {
        console.error('Failed to fetch movies:', error)
      }
    }

    fetchMovies()
  }, [])

  return (
    <div className={styles.Mainwrapper}>
      <SlidShow title="Netflix Trending" movies={movies.trending} />
      <SlidShow title="Netflix Originals" movies={movies.netflixOriginals} />
      <SlidShow title="Top Rated Movies" movies={movies.topRatedMovies} />
      <SlidShow title="Action Movies" movies={movies.actionMovies} />
      <SlidShow title="Comedy Movies" movies={movies.comedyMovies} />
      <SlidShow title="Horror Movies" movies={movies.horrorMovies} />
      <SlidShow title="Romance Movies" movies={movies.romanceMovies} />
      <SlidShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

  export default DisplayRow;
