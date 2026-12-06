import { useEffect, useState } from "react";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import Styles from "./Header.module.css";
function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${Styles.Header} ${isScrolled ? Styles.scrolled : ""}`}
    >
      <div className={Styles.Container}>
        <img className={Styles.logo} src={logo} alt="Netflix logo" />
        <nav className={Styles.nav}>
          <Link className={Styles.navLink} to="/">
            Home
          </Link>
          <Link className={Styles.navLink} to="/tv-shows">
            Tv Show
          </Link>
          <Link className={Styles.navLink} to="/movies">
            Movies
          </Link>
          <Link className={Styles.navLink} to="/new-and-popular">
            New & Popular
          </Link>
          <Link className={Styles.navLink} to="/my-list">
            My List
          </Link>
          <Link className={Styles.navLink} to="/browse-by-language">
            Browse by Language
          </Link>
        </nav>
        <div className={Styles.rightsection}>
          <div className={Styles.searchcontainer}>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={Styles.searchButton}
            >
              <Search size={20} />
            </button>
            {isSearchOpen && (
              <input
                type="text"
                placeholder="movie title"
                className={Styles.seachInput}
              />
            )}
          </div>

          <button className={Styles.iconButton}>
            <Bell size={20} />
            <span className={Styles.notificationBadge}>4</span>
          </button>

          <div className={Styles.profileContainer}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={Styles.profileButton}
            >
              <div className={Styles.profileAvatar}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
            </button>
            {isProfileOpen && (
              <div className={Styles.profileMenu}>
                <Link className={Styles.profileMenuItem}>Account</Link>
                <Link className={Styles.profileMenuItem}>help center</Link>
                <hr className={Styles.profileMenuDivider} />
                <button className={Styles.profileMenuItem}>sign out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
