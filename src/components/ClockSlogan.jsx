import styles from "../App.module.css";

function ClockSlogan() {
  return (
    <div className={styles.sloganContainer}>
      <p className={styles.slogan}>
        This is the clock that shows the time in Bharat at all times ⏰
      </p>
    </div>
  );
}

export default ClockSlogan;