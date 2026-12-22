import React from "react";

const Footer = () => {
  return (
    <div className="footer-wrapper py-10 px-3.75 bg-amber-100">
      <div className="container max-w-6xl mx-auto flex items-center justify-between">
        <div className="copyright">
          <p>© [2026] GyanAiBharat Pvt Ltd. All rights reserved.</p>
        </div>
        <div className="footer-links">
          <ul className="flex items-center gap-4 text-black">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Address</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Footer;
