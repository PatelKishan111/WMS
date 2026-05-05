// src/pages/common/HomePage.js
import { useNavigate } from "react-router-dom";
import styles from "../../styles/HomePage.module.css";

const HomePage = () => {
  const navigate = useNavigate();

  const handleNavigate = (module) => {
    navigate(`/login/${module}`);
  };

  return (
    <div className={styles.homeContainer}>
      <h1 className={styles.title}>Web Medical Solution</h1>
      <div className={styles.moduleBox}>
        <p className={styles.moduleText}>Select a module to continue</p>
        <div className={styles.buttonGroup}>
          <button className={styles.btnPhysio} onClick={() => handleNavigate("physio")}>
            Physio
          </button>
          <button className={styles.btnDental} onClick={() => handleNavigate("dental")}>
            Dental
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;