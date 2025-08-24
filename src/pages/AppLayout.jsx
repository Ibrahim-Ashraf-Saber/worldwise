import Map from "../components/Map";
import Sidbar from "../components/Sidebar";
import User from "../components/User";
import styles from "./AppLayout.module.css";

function AppLayout() {
  return (
    <div className={styles.app}>
      <Sidbar />
      <Map />
      <User />
    </div>
  );
}

export default AppLayout;
