export default function Info() {
  return (
    <div data-info>
      <h1
        style={{
          margin: "40px 0 36px",
          fontFamily: "'Texturina Variable', serif",
          fontWeight: "400",
          fontSize: "64px",
          lineHeight: "96px",
        }}
      >
        {
          "Hi, I'm Nico. I'm a software engineer from the San Francisco Bay Area, currently in Brooklyn and at "
        }
        <a
          href={"https://americanexpress.com"}
          target={"_blank"}
          style={{
            color: "inherit",
            fontFamily: "Ubuntu, sans-serif",
            fontWeight: "700",
          }}
        >
          {"American Express"}
        </a>
        {"."}
      </h1>
      <div style={{ height: "1px", background: "#494949" }}></div>
      <div
        style={{
          fontFamily: "'Instrument Sans Variable', Arial, sans-serif",
          fontSize: "14px",
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: "20px",
          marginTop: "20px",
          fontWeight: "400",
        }}
      >
        <div
          className="info-wide"
          style={{ gridColumn: "span 4", fontWeight: "500" }}
        >
          {"About"}
        </div>
        <div
          className="info-wide"
          style={{
            gridColumn: "span 6",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <p style={{ margin: "0" }}>
            {
              "I’m a software engineer who enjoys building clean, reliable web applications. I like the slow, thoughtful process of taking ideas from concept to production and continuously shaping them through iteration and refinement."
            }
          </p>
          <p style={{ margin: "0" }}>
            {
              "Outside of my day job, you'll find me running along the Williamsburg waterfront, watching a movie, or playing basketball with friends."
            }
          </p>
        </div>
      </div>
      <div
        style={{ height: "1px", background: "#494949", marginTop: "20px" }}
      ></div>
      <div
        style={{
          fontFamily: "'Instrument Sans Variable', Arial, sans-serif",
          fontSize: "14px",
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: "20px",
          marginTop: "20px",
          fontWeight: "400",
        }}
      >
        <div
          className="info-wide"
          style={{
            gridColumn: "1 / span 2",
            gridRow: "span 4",
            fontWeight: "500",
          }}
        >
          {"Curriculum Vitae"}
        </div>
        <div
          className="info-wide"
          style={{ gridColumn: "3 / span 2", fontWeight: "500" }}
        >
          {"American Express"}
        </div>
        <div
          className="info-role"
          style={{
            gridColumn: "5 / span 6",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span>{"Engineer III"}</span>
          <span>{"Engineer II"}</span>
          <span>{"Engineer I"}</span>
        </div>
        <div
          className="info-date"
          style={{
            gridColumn: "11 / span 2",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span>{"2026 - Present"}</span>
          <span>{"2023 - 2026"}</span>
          <span>{"2021 - 2023"}</span>
        </div>
        <div
          className="info-wide"
          style={{ gridColumn: "3 / span 2", fontWeight: "500" }}
        >
          {"Maxim Integrated"}
        </div>
        <div className="info-role" style={{ gridColumn: "5 / span 6" }}>
          {"IT Business Intelligence Intern"}
        </div>
        <div className="info-date" style={{ gridColumn: "11 / span 2" }}>
          {"2020"}
        </div>
        <div
          className="info-wide"
          style={{ gridColumn: "3 / span 2", fontWeight: "500" }}
        >
          {"LMU Computer Science"}
        </div>
        <div className="info-role" style={{ gridColumn: "5 / span 6" }}>
          {"Teaching Assistant"}
        </div>
        <div className="info-date" style={{ gridColumn: "11 / span 2" }}>
          {"2018 - 2020"}
        </div>
        <div
          className="info-wide"
          style={{ gridColumn: "3 / span 2", fontWeight: "500" }}
        >
          {"Loyola Marymount University"}
        </div>
        <div className="info-role" style={{ gridColumn: "5 / span 6" }}>
          {"Bachelor of Arts, Computer Science"}
        </div>
        <div className="info-date" style={{ gridColumn: "11 / span 2" }}>
          {"2017 - 2021"}
        </div>
      </div>
      <div
        style={{ height: "1px", background: "#494949", marginTop: "20px" }}
      ></div>
      <div
        style={{
          fontFamily: "'Instrument Sans Variable', Arial, sans-serif",
          fontSize: "14px",
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: "20px",
          marginTop: "20px",
          fontWeight: "500",
        }}
      >
        <div className="info-link" style={{ gridColumn: "span 2" }}>
          <a
            href={"https://github.com/nraymundo"}
            target={"_blank"}
            rel={"noreferrer"}
          >
            {"GitHub "}
            <svg
              aria-hidden={"true"}
              width={"9"}
              height={"9"}
              viewBox={"0 0 9 9"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.2"}
              style={{ marginLeft: "3px", verticalAlign: "3px" }}
            >
              <path d={"M1 8 8 1M2 1h6v6"}></path>
            </svg>
          </a>
        </div>
        <div className="info-link" style={{ gridColumn: "span 2" }}>
          <a
            href={"https://www.linkedin.com/in/nicolasraymundo/"}
            target={"_blank"}
            rel={"noreferrer"}
          >
            {"LinkedIn "}
            <svg
              aria-hidden={"true"}
              width={"9"}
              height={"9"}
              viewBox={"0 0 9 9"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.2"}
              style={{ marginLeft: "3px", verticalAlign: "3px" }}
            >
              <path d={"M1 8 8 1M2 1h6v6"}></path>
            </svg>
          </a>
        </div>
        <div className="info-link" style={{ gridColumn: "span 2" }}>
          <a
            href={"https://www.instagram.com/nicoraymundo/"}
            target={"_blank"}
            rel={"noreferrer"}
          >
            {"Instagram "}
            <svg
              aria-hidden={"true"}
              width={"9"}
              height={"9"}
              viewBox={"0 0 9 9"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.2"}
              style={{ marginLeft: "3px", verticalAlign: "3px" }}
            >
              <path d={"M1 8 8 1M2 1h6v6"}></path>
            </svg>
          </a>
        </div>
        <div className="info-link" style={{ gridColumn: "span 2" }}>
          <a
            href={"https://twitter.com/nicoraymundo2"}
            target={"_blank"}
            rel={"noreferrer"}
          >
            {"Twitter "}
            <svg
              aria-hidden={"true"}
              width={"9"}
              height={"9"}
              viewBox={"0 0 9 9"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.2"}
              style={{ marginLeft: "3px", verticalAlign: "3px" }}
            >
              <path d={"M1 8 8 1M2 1h6v6"}></path>
            </svg>
          </a>
        </div>
        <div className="info-link" style={{ gridColumn: "span 4" }}>
          <a href={"mailto:nico@nicoraymundo.com"}>
            {"nico@nicoraymundo.com "}
            <svg
              aria-hidden={"true"}
              width={"9"}
              height={"9"}
              viewBox={"0 0 9 9"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.2"}
              style={{ marginLeft: "3px", verticalAlign: "3px" }}
            >
              <path d={"M1 8 8 1M2 1h6v6"}></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
