const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
    return (
      <footer id="footer" className="text-center w-full border-t border-white/10 px-4 py-6 flex">
        <span className="text-xs text-gray-400 m-auto">Matias Exequiel Videla - All Rights Reserved - {CURRENT_YEAR}</span>
      </footer>
    );
  };
  export default Footer;
