import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
  Linkedin,
  Facebook,
  Whatsapp,
  Envelope,
  BoxSeam,
  Cpu,
  Database,
} from "react-bootstrap-icons";

import handleCopy from "../services/CopyClipboard";

import developer from "../assets/developer.jpeg";
import "./AboutPage.css";

const AboutPage = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { setMessage } = useOutletContext<{
    setMessage: (msg: {
      msg: string;
      type?: "success" | "danger" | "warning" | "info";
    }) => void;
  }>();

  const contacts = [
    {
      icon: <Linkedin size={24} />,
      text: "mdrayhan03",
      link: "https://linkedin.com/...",
    },
    {
      icon: <Facebook size={24} />,
      text: "mdrayhan03",
      link: "https://facebook.com/...",
    },
    {
      icon: <Whatsapp size={24} />,
      text: "01312961737",
      link: "https://wa.me/...",
    },
    {
      icon: <Envelope size={24} />,
      text: "mostafaizurrahman2021@gmail.com",
      link: "mailto:...",
    },
  ];

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-danger mb-3">Sweet Movie Home</h1>
        <p className="lead text-light mx-auto" style={{ maxWidth: "800px" }}>
          Ditch the wait. Experience{" "}
          <span className="text-white fw-bold">
            seamless, ultra-HD streaming
          </span>{" "}
          powered by your local network. No data costs, no buffering—just pure
          entertainment delivered at{" "}
          <span className="text-danger fw-bold">lightning speed</span>.
        </p>
      </div>

      <div className="p-5 d-flex flex-column flex-lg-row justify-content-center align-items-center gap-5">
        <div className="d-flex flex-column justify-content-center align-items-center w-50">
          <img
            className="rounded-circle mb-4 border border-2 border-secondary p-1"
            src={developer}
            alt="Developer"
            style={{ width: "200px", height: "200px", objectFit: "cover", cursor: "pointer" }}
            title="Developer Rayhan"
          />
          <h2 className="text-light fw-bold h3">MD. Rayhan Hossain</h2>
          <p className="text-light mb-4">Fullstack Developer</p>
          <div className="d-flex flex-column gap-2 justify-content-center align-items-center">
            <div className="d-flex gap-3 justify-content-center align-items-center">
              {contacts.map((item, index) => (
                <a
                  key={index}
                  className="text-light c-contact"
                  href={item.link}
                  onClick={(e) => {e.preventDefault(); handleCopy({text: item.link, setMessage})}}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <div className="d-flex justify-content-center align-items-center">
              {hoveredIndex !== null && (
                <p className="c-contact-text m-0 fw-bold animate-fade-in">
                  {contacts[hoveredIndex].text}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="d-flex flex-column justify-content-center align-items-center w-50">
          <h3 className="text-light">Stack Used</h3>
          <div className="d-flex flex-column gap-4 text-light">
            {/* Frontend */}
            <div className="d-flex align-items-center">
              <div className="bg-secondary bg-opacity-10 p-3 rounded-3 me-3">
                <BoxSeam size={28} className="text-info" />
              </div>
              <div>
                <h5 className="mb-0 fw-bold">Frontend</h5>
                <small className="text-info">
                  React.js with TypeScript & Bootstrap
                </small>
              </div>
            </div>

            {/* Backend */}
            <div className="d-flex align-items-center">
              <div className="bg-secondary bg-opacity-10 p-3 rounded-3 me-3">
                <Cpu size={28} className="text-success" />
              </div>
              <div>
                <h5 className="mb-0 fw-bold">Backend</h5>
                <small className="text-info">Django (Python)</small>
              </div>
            </div>

            {/* Database */}
            <div className="d-flex align-items-center">
              <div className="bg-secondary bg-opacity-10 p-3 rounded-3 me-3">
                <Database size={28} className="text-warning" />
              </div>
              <div>
                <h5 className="mb-0 fw-bold">Database</h5>
                <small className="text-info">SQLite3</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
