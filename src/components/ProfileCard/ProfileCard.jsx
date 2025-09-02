import React from "react";
import styles from "./ProfileCard.module.css";

export default function ProfileCard({ profile, formatter }) {
  const { name, network, networkUrl, bio, avatar, gradientFrom, gradientTo } = profile;
  const formattedName = formatter ? formatter(name) : name;

  return (
    <article
      className={styles.profileCard}
      style={{
        "--gradient-from": gradientFrom,
        "--gradient-to": gradientTo,
      }}
    >
      <div className={styles.header} />

      <img
        className={styles.avatar}
        src={avatar}
        alt={`${name} avatar`}
        loading="lazy"
      />

      <div className={styles.body}>
        <h2 className={styles.name}>{formattedName}</h2>

        <a
          className={styles.network}
          href={networkUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Visitar ${network} de ${name}`}
        >
          {network}
        </a>

        <p className={styles.bio}>{bio}</p>

        <a
          className={styles.button}
          href={networkUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          Visit Profile
        </a>
      </div>
    </article>
  );
}