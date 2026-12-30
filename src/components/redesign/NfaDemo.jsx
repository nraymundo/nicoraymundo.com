export default function NfaDemo() {
  return (
    <div
      className={"demo"}
      data-demo={"nfa"}
      aria-label={"NFA reading the string 100 and accepting it"}
    >
      <svg viewBox={"0 0 400 300"}>
        <defs>
          <marker
            id={"nfah"}
            viewBox={"0 0 10 10"}
            refX={"9"}
            refY={"5"}
            markerWidth={"6"}
            markerHeight={"6"}
            orient={"auto"}
          >
            <path d={"M0 0L10 5L0 10z"} fill={"#6C7075"} />
          </marker>
        </defs>
        <g
          fill={"none"}
          stroke={"#6C7075"}
          strokeWidth={"1.5"}
          markerEnd={"url(#nfah)"}
        >
          <path d={"M14 150H32"} />
          <path d={"M72 150H132"} />
          <path d={"M62 168Q152 232 244 170"} />
          <path d={"M50 170Q190 288 338 170"} />
          <path d={"M174 150H230"} />
          <path d={"M272 150H320"} />
          <path d={"M142 133C118 82 190 82 166 133"} />
        </g>
        <g fill={"#A9ADB2"} fontSize={"15"} textAnchor={"middle"}>
          <text x={"102"} y={"142"}>
            {"λ"}
          </text>
          <text x={"152"} y={"196"}>
            {"λ"}
          </text>
          <text x={"194"} y={"243"}>
            {"λ"}
          </text>
          <text x={"154"} y={"84"}>
            {"0, 1"}
          </text>
          <text x={"202"} y={"142"}>
            {"0"}
          </text>
          <text x={"296"} y={"142"}>
            {"0"}
          </text>
        </g>
        <circle
          cx={"52"}
          cy={"150"}
          r={"20"}
          stroke={"#EDEDED"}
          strokeWidth={"1.5"}
          style={{ fill: "#17181A", animation: "nq0 7s linear infinite" }}
        />
        <text
          x={"52"}
          y={"155"}
          textAnchor={"middle"}
          fontSize={"14"}
          fill={"#EDEDED"}
        >
          {"q0"}
        </text>
        <circle
          cx={"154"}
          cy={"150"}
          r={"20"}
          stroke={"#EDEDED"}
          strokeWidth={"1.5"}
          style={{ fill: "#17181A", animation: "nq1 7s linear infinite" }}
        />
        <text
          x={"154"}
          y={"155"}
          textAnchor={"middle"}
          fontSize={"14"}
          fill={"#EDEDED"}
        >
          {"q1"}
        </text>
        <circle
          cx={"252"}
          cy={"150"}
          r={"20"}
          stroke={"#EDEDED"}
          strokeWidth={"1.5"}
          style={{ fill: "#17181A", animation: "nq2 7s linear infinite" }}
        />
        <text
          x={"252"}
          y={"155"}
          textAnchor={"middle"}
          fontSize={"14"}
          fill={"#EDEDED"}
        >
          {"q2"}
        </text>
        <circle
          cx={"344"}
          cy={"150"}
          r={"20"}
          stroke={"#EDEDED"}
          strokeWidth={"1.5"}
          style={{ fill: "#17181A", animation: "nq3 7s linear infinite" }}
        />
        <circle
          cx={"344"}
          cy={"150"}
          r={"15"}
          fill={"none"}
          stroke={"#EDEDED"}
        />
        <text
          x={"344"}
          y={"155"}
          textAnchor={"middle"}
          fontSize={"14"}
          fill={"#EDEDED"}
        >
          {"q3"}
        </text>
        <g fontSize={"26"} textAnchor={"middle"}>
          <text
            x={"176"}
            y={"52"}
            style={{ fill: "#8A8D91", animation: "nc0 7s linear infinite" }}
          >
            {"1"}
          </text>
          <text
            x={"200"}
            y={"52"}
            style={{ fill: "#8A8D91", animation: "nc1 7s linear infinite" }}
          >
            {"0"}
          </text>
          <text
            x={"224"}
            y={"52"}
            style={{ fill: "#8A8D91", animation: "nc2 7s linear infinite" }}
          >
            {"0"}
          </text>
        </g>
        <text
          x={"200"}
          y={"282"}
          textAnchor={"middle"}
          fontSize={"18"}
          fill={"#F0935C"}
          style={{ animation: "nok 7s linear infinite" }}
        >
          {"Accepted"}
        </text>
      </svg>
    </div>
  );
}
