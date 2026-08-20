function HeroCard() {
  return (
    <div className="hero-card-wrapper">
        <div className="react-badge">
           React Dev
        </div>




    <div className="hero-card">

      {/* Top */}
      <div className="code-header">

        <div className="window-buttons">
          <span className="red"></span>
          <span className="yellow"></span>
          <span className="green"></span>
        </div>

        <span className="file-name">salma.jsx</span>

      </div>


      {/* Code */}
      <div className="code-content">

        <p>
          <span className="keyword">const</span>{" "}
          <span className="variable">developer</span> = &#123;
        </p>

        <p className="indent">
          name: <span className="string">"Salma"</span>,
        </p>

        <p className="indent">
          role: <span className="string">"Front-End Developer"</span>,
        </p>

        <p className="indent">
          stack: [
        </p>

        <p className="indent-2">
          <span className="string">"HTML"</span>,{" "}
          <span className="string">"CSS"</span>,
        </p>

        <p className="indent-2">
          <span className="string">"JavaScript"</span>,{" "}
          <span className="string">"React"</span>,
        </p>

        <p className="indent-2">
          <span className="string">"Bootstrap"</span>
        </p>

        <p className="indent">
          ]
        </p>

        <p>&#125;</p>

        <p className="ready">
          &gt; ready_to_build() ✓
        </p>

      </div>

    </div>
    <div className="uiux-badge">
        UI/UX</div>

    </div>
  );
}

export default HeroCard;