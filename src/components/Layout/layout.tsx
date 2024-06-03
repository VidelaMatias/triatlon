import { ReactNode } from "react";
import Footer from "@/components/Footer/footer";
import Header from "../header/header"
interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="main-container">{children}</main>
      <Footer />
    </>

  );
}
export default Layout;