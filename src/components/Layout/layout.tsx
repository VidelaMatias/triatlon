import { ReactNode } from "react";
import Footer from "../footer/footer";
import Header from "../header/header"

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
      <div>
        <Header/>
        <main>{children}</main>
        <Footer />
      </div>
    );
  }
  export default Layout;