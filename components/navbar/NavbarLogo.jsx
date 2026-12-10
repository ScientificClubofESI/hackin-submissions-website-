"use client";

import { useId } from "react";
import styles from "./Navbar.module.css";

export default function NavbarLogo({ className = styles.logoSvg }) {
  const uid = useId().replace(/:/g, "");
  const pillarGradId = `hackin_pillar_grad_${uid}`;
  const dotGradId = `hackin_dot_grad_${uid}`;
  const wordmarkClipId = `hackin_wordmark_clip_${uid}`;

  return (
    <svg
      viewBox="-6 -6 339 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={pillarGradId}
          x1="53.0404"
          y1="93.2019"
          x2="53.0404"
          y2="41.9138"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2568FF" />
          <stop offset="1" stopColor="#1FFAFE" />
        </linearGradient>

        <linearGradient
          id={dotGradId}
          x1="258.589"
          y1="43.8774"
          x2="258.589"
          y2="31.3657"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2568FF" />
          <stop offset="1" stopColor="#1FFAFE" />
        </linearGradient>

        <clipPath id={wordmarkClipId}>
          <rect
            x="70"
            y="-6"
            width="265"
            height="106"
            className={styles.wordmarkRevealRect}
          />
        </clipPath>
      </defs>

      <g>
        <path
          pathLength="1"
          d="M13.9054 0V44.3714L0.00025177 52.0228V0H13.9054Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinejoin="miter"
          className={`${styles.emblemPath} ${styles.emblemLeft}`}
        />
        <path
          pathLength="1"
          d="M58.8466 37.6912L14.8383 63.0987C14.2598 63.4323 13.9051 64.0488 13.9051 64.716V93.2019H0V56.9801C0 56.313 0.358911 55.6965 0.937411 55.3629L45.0893 29.8709C45.7015 29.5162 46.0816 28.8617 46.0816 28.1523L46.2083 19.3523L60.2231 11.8107L59.9951 35.7023C59.9951 36.5257 59.5602 37.2816 58.8466 37.6954V37.6912Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinejoin="miter"
          className={`${styles.emblemPath} ${styles.emblemDiag}`}
        />
        <path
          pathLength="1"
          d="M46.3685 15.6744V0H59.7162V7.6514L46.3685 15.6744Z"
          fill="#1FFAFE"
          stroke="#1FFAFE"
          strokeWidth="1.6"
          strokeLinejoin="miter"
          className={`${styles.emblemPath} ${styles.emblemTopBlock}`}
        />
        <path
          pathLength="1"
          d="M46.09 93.2019V49.1894L59.9951 41.9138V93.2019H46.09Z"
          fill={`url(#${pillarGradId})`}
          stroke="#22b1ff"
          strokeWidth="1.6"
          strokeLinejoin="miter"
          className={`${styles.emblemPath} ${styles.emblemPillar}`}
        />
      </g>

      <g clipPath={`url(#${wordmarkClipId})`} className={styles.wordmarkGroup}>
        <path
          d="M107.373 31.3655H96.4698L74.4995 92.2009H85.4867L90.4779 78.1353H113.2L118.111 92.2009H129.347L107.377 31.3655H107.373ZM93.5604 69.1496L100.549 49.5101C100.828 48.6782 101.089 47.8295 101.343 46.9723C101.592 46.1109 101.773 45.4057 101.883 44.8525C101.938 45.4606 102.107 46.1827 102.381 47.0145C102.66 47.8464 102.909 48.6782 103.133 49.5101L110.126 69.1496H93.5646H93.5604Z"
          fill="#ffffff"
        />
        <path
          d="M176.531 71.8943C175.53 75.2809 173.546 77.9707 170.581 79.968C167.609 81.9653 164.049 82.966 159.885 82.966C156.224 82.966 153.019 82.092 150.275 80.3438C147.526 78.5956 145.406 76.1296 143.907 72.9373C142.408 69.745 141.661 66.046 141.661 61.8276C141.661 57.6092 142.408 53.6694 143.907 50.5109C145.406 47.3481 147.526 44.9075 150.275 43.1846C153.019 41.466 156.224 40.6046 159.885 40.6046C163.99 40.6046 167.474 41.5885 170.332 43.5605C173.191 45.5282 175.146 48.2898 176.202 51.8368H187.438C186.771 47.4537 185.187 43.6702 182.692 40.4779C180.196 37.2898 177.034 34.8069 173.208 33.0292C169.378 31.2557 165.05 30.3647 160.223 30.3647C154.345 30.3647 149.156 31.6695 144.663 34.2791C140.17 36.8844 136.686 40.5497 134.216 45.2621C131.746 49.9788 130.513 55.4978 130.513 61.8233C130.513 68.1488 131.721 73.7396 134.132 78.4267C136.547 83.1138 139.929 86.7453 144.287 89.3295C148.641 91.9095 153.788 93.1975 159.725 93.1975C164.551 93.1975 168.922 92.3107 172.832 90.533C176.742 88.7595 179.989 86.2597 182.569 83.0463C185.149 79.8286 186.826 76.1127 187.607 71.8943H176.54H176.531Z"
          fill="#ffffff"
        />
        <path
          d="M224.842 57.3431L224.301 56.4183L217.477 65.573L217.895 66.2908L232.958 92.2051H245.275L224.846 57.3473L224.842 57.3431ZM232.455 31.3655L207.82 63.3308L205.325 66.5695V82.4635L207.82 79.2501L217.891 66.2866L224.837 57.3431L245.017 31.3655H232.451H232.455ZM197.171 31.3655V92.2009H207.82V31.3655H197.171Z"
          fill="#ffffff"
        />
        <path
          d="M253.26 48.2602V92.2009H263.914V42.4836L253.26 48.256V48.2602Z"
          fill="#ffffff"
        />
        <path
          d="M316.511 31.3655V74.5587L287.966 31.3655H277.397V92.2009H287.886V49.0709L316.511 92.2009H327V31.3655H316.511Z"
          fill="#ffffff"
        />
        <path
          d="M253.26 43.8774V31.3657H263.914V37.4759L253.26 43.8774Z"
          fill={`url(#${dotGradId})`}
        />
      </g>
    </svg>
  );
}
