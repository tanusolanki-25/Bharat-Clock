import { useState, useEffect } from "react";
import styles from "../App.module.css";

function CurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.timeContainer}>
      <p className={styles.time}>
        {time.toLocaleDateString()} <br />
        {time.toLocaleTimeString('en-IN', { hour12: true })}
      </p>
    </div>
  );
}

export default CurrentTime;