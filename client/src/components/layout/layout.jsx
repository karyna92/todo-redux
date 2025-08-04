import React from "react";
import styles from "./layout.module.scss";

export default function Layout({ children }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>My App</h1>
        {/* Add navigation or logo here */}
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} My App. All rights reserved.</p>
      </footer>
    </div>
  );
}
