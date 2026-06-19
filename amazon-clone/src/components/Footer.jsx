import React from "react";
import "../styles/Home.css";

const FOOTER_COLS = [
  {
    head: "Get to Know Us",
    links: ["About Amazon", "Careers", "Press Releases", "Amazon Science"],
  },
  {
    head: "Connect with Us",
    links: ["Facebook", "Twitter", "Instagram"],
  },
  {
    head: "Make Money with Us",
    links: [
      "Sell on Amazon",
      "Sell under Amazon Accelerator",
      "Protect and Build Your Brand",
      "Amazon Global Selling",
      "Become an Affiliate",
    ],
  },
  {
    head: "Let Us Help You",
    links: [
      "COVID-19 and Amazon",
      "Your Account",
      "Returns Centre",
      "100% Purchase Protection",
      "Amazon App Download",
      "Help",
    ],
  },
];

/**
 * Site footer with columns and copyright.
 */
export default function Footer() {
  return (
    <footer>
      <div
        className="footer-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </div>
      <div className="footer-grid">
        {FOOTER_COLS.map((col) => (
          <div key={col.head} className="footer-col">
            <h4>{col.head}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <strong style={{ color: "#ff9900" }}>amazon</strong>
        <span style={{ color: "white" }}>.in</span>
        &nbsp;— Clone built for demo purposes only. Not affiliated with Amazon.com, Inc.
        <br />© 2026 Amazon Clone
      </div>
    </footer>
  );
}
