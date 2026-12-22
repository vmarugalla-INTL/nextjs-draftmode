import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
            To get started, To know about NextJs Draft Mode.
            <nav>
            <h2>Posts</h2>
            <div className={styles.ctas}>
              <Link className={styles.primary} href="/posts/hello-world">
                Hello World
              </Link>
              <Link className={styles.secondary} href="/posts/coming-soon">
                Coming Soon (draft only)
              </Link>
            </div>
          </nav>    
        </div>
      </main>
    </div>
  );
}
