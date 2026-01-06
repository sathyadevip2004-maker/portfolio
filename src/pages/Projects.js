import React from "react";

export default function App() {
  const styles = {
    app: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "black",
      fontFamily: "Arial, sans-serif",
      pointerEvents: "none", // ✅ ADD THIS
    },

    container: {
      display: "flex",
      flexDirection: "column",
      gap: "25px",
      width: "90%",
      maxWidth: "600px",
      pointerEvents: "auto", // ✅ ADD THIS
    },

    card: {
      background: "#ffffff",
      padding: "25px",
      borderRadius: "12px",
      textAlign: "center",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },

    title: {
      marginBottom: "10px",
      color: "#333",
    },

    desc: {
      marginBottom: "15px",
      color: "#555",
      lineHeight: "1.5",
    },

    button: {
      display: "inline-block",
      padding: "10px 20px",
      background: "#667eea",
      color: "#fff",
      textDecoration: "none",
      borderRadius: "6px",
      fontWeight: "bold",
      cursor: "pointer",
      pointerEvents: "auto", // ✅ FIX
      position: "relative", // ✅ FIX
      zIndex: 10, // ✅ FIX
    },
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        {/* Project 1 */}
        <div style={styles.card}>
          <h2 style={styles.title}>Calculator Web App</h2>
          <p style={styles.desc}>
            This is a fully functional and responsive calculator web application
            designed to perform basic arithmetic operations such as addition,
            subtraction, multiplication, and division. The application is built
            with a clean and user-friendly interface and works smoothly across
            all devices.
          </p>

          {/* ✅ WORKING NETLIFY LINK */}
          <a
            href="https://sensational-kleicha-c6dabb.netlify.app/"
            target="_blank"
            rel="noreferrer"
            style={styles.button}
          >
            Live Demo
          </a>
        </div>

        {/* Project 2 */}
        <div style={styles.card}>
          <h2 style={styles.title}>SathyaStores (Flipkart-Style E-Commerce)</h2>
          <p style={styles.desc}>
           This is a simple e-commerce website built using HTML, CSS, and JavaScript.
It allows users to browse products, view details, and add items to the cart with smooth navigation.
This project showcases my front-end development skills and understanding of real-world shopping website functionality
          </p>

          {/* ✅ WORKING NETLIFY LINK */}
          <a
            href="https://gregarious-kelpie-34c730.netlify.app/"
            target="_blank"
            rel="noreferrer"
            style={styles.button}
          >/
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
