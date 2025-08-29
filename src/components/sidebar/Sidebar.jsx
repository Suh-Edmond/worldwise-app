import styles from "./Sidebar.module.css";
import Logo from "../logo/Logo";
import AppNav from "../appnav/AppNav";
import Footer from "../footer/Footer";
import { Outlet } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet />

      <Footer />
    </div>
  );
};

export default Sidebar;
