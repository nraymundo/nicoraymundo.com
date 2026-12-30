export default function PivotDemo() {
  return (
    <div
      className={"demo"}
      data-demo={"pivot"}
      aria-label={"Pivot code compiling to JavaScript"}
    >
      <div style={{ animation: "pvA 9s linear infinite", opacity: "0" }}>
        <span className={"tag"}>{"gcd.pivot"}</span>
        <pre style={{ top: "18cqw" }}>
          <span
            style={{
              display: "block",
              width: "max-content",
              animation: "pv0 9s linear infinite",
            }}
          >
            {"gcd("}
            <i>{"num"}</i>
            {" a, "}
            <i>{"num"}</i>
            {" b) -> "}
            <i>{"num"}</i>
          </span>
          <span
            style={{
              display: "block",
              width: "max-content",
              animation: "pv1 9s linear infinite",
            }}
          >
            {"  "}
            <i>{"return"}</i>
            {" a "}
            <i>{"when"}</i>
            {" b == 0"}
          </span>
          <span
            style={{
              display: "block",
              width: "max-content",
              animation: "pv2 9s linear infinite",
            }}
          >
            {"    "}
            <i>{"otherwise"}</i>
            {" gcd(b, a % b);"}
          </span>
          <span
            style={{
              display: "block",
              width: "max-content",
              animation: "pv3 9s linear infinite",
            }}
          >
            <i>{"end"}</i>
          </span>
        </pre>
      </div>
      <div style={{ animation: "pvB 9s linear infinite" }}>
        <span className={"tag"}>{"gcd.js"}</span>
        <pre style={{ top: "17cqw" }}>
          <i>{"function"}</i>
          {" gcd(a, b) {\n    "}
          <i>{"return"}</i>
          {" b === 0\n        ? a\n        : gcd(b, a % b);\n};"}
        </pre>
      </div>
    </div>
  );
}
