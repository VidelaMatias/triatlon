const Footer = () => {
  
    const date = new Date().getFullYear();
    return (
      <div id="footer" className="text-center w-full bg-secondary-background-blue h-12 flex">
        <span className="font-bold text-md text-textPrimary m-auto">Matias Exequiel Videla - All Rights Reserved - {date}</span>
      </div>
    );
  };
  export default Footer;
  