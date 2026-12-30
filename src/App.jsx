
import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const goTo = (selectedPage) => {
    setPage(selectedPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => goTo("home")}
        >
          Home
        </button>

        <button
          className={page !== "home" ? "active" : ""}
          onClick={() => goTo("about")}
        >
          About
        </button>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <section className="home-page">

          <div className="gold-decoration top-decoration">
            ✨ 🎊 ✨
          </div>

          <div className="home-content">
            <div className="happy-text">Happy</div>

            <div className="sender">
              Lovely wish from :
              <br />
              Jesna
            </div>

            <h1>NEW YEAR</h1>

            <p className="year">2027</p>
          </div>

          <div className="champagne">
            🥂
          </div>

          <div className="gold-decoration bottom-decoration">
            ✨ 🎉 ✨
          </div>

        </section>
      )}

      {/* ABOUT PAGE */}
      {page === "about" && (
        <section className="about-page">

          <h1 className="malayalam-heading">
            ഒരു GOOD വർഷത്തിനായുള്ള
            <br />
            ചെറിയ പ്രാർത്ഥന!
          </h1>

          <div className="wish-content">

            <p>
              സംഭവിച്ചതെല്ലാം GOOD- ന്,
              <br />
              സംഭവിക്കാൻ പോകുന്നതെല്ലാം GOOD- ന്,
              <br />
              ഇനി ഒന്നും സംഭവിച്ചിട്ടില്ലെങ്കിൽ അത് VERY VERY GOOD-ന്! 😂
            </p>

            <p className="main-wish">
              എനിക്കൊന്നേ പറയാനുള്ളൂ, പുതിയതൊക്കെ വരട്ടെ
              ഇനിയെങ്കിലും മറ്റൊന്നും പറ്റാതെ നമ്മുടെ
              കാര്യങ്ങളൊക്കെ ജീവിതിക്കാൻ നോക്കാം.
              <br />
              പുതിയ വർഷത്തിൽ ടെൻഷൻ കുറയട്ടെ, സന്തോഷം
              കൂടട്ടെ, പോക്കറ്റ് നിറയട്ടെ, ആഗ്രഹങ്ങളൊക്കെ
              നടക്കട്ടെ! 😊
            </p>

            <div className="happy-ending">
              <span>അപ്പോ ഒരുപൊളി! 🥳 ❤️</span>
              <strong>HAPPY NEW YEAR 2027! 🎉</strong>
            </div>

          </div>

          <div className="wish-box">
            <p>
              പിന്നെല്ലേ, ഒരു wish
              <br />
              ഉണ്ടായിരുന്നു......
              <br />
              Will you do it for me..?
            </p>

            <button
              className="click-button"
              onClick={() => goTo("final")}
            >
              Click
            </button>
          </div>

        </section>
      )}

      {/* FINAL MESSAGE */}
      {page === "final" && (
        <section className="final-page">

          <div className="final-message">
            Will I be lucky enough to hear an
            <br />
            "I love you" at least once this year?
          </div>

          <div className="love-emojis">
            🥺 ❤️
          </div>

          <button
            className="back-button"
            onClick={() => goTo("about")}
          >

            Go Back
          </button>

        </section>
      )}

      {/* FOOTER */}
      <footer>
        Made with ❤️ by Jesna
      </footer>

    </div>
  );
}

export default App;
