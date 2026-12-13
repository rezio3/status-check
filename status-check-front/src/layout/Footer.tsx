import Text from "../components/Text";
import carStatusLogo from "../assets/logoCarStatusLight.svg";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer-bar">
      <div className="container footer-bar__inner">
        <div className="footer-bar__brand">
          <div className="footer-bar__logo-row">
            <img src={carStatusLogo} alt="" className="footer-bar__logo" />
            <Text as="span" className="footer-bar__name">
              Car status
            </Text>
          </div>
          <Text className="footer-bar__tagline">
            Status naprawy Twojego auta zawsze pod ręką.
          </Text>
        </div>
        <Text className="footer-bar__copyright">
          © {new Date().getFullYear()} Car-status.pl · Wszelkie prawa
          zastrzeżone
        </Text>
      </div>
    </footer>
  );
};

export default Footer;
