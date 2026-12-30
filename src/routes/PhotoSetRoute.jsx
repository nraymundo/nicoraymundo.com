import { Navigate, useParams } from "react-router-dom";

// Old trip addresses still work: they forward to the trip's new page.
const renamed = {
  "new-mexico": "new-mexico-badlands-balloon-fiesta",
  vegas: "day-n-vegas",
};

export default function PhotoSetRoute() {
  const { slug } = useParams();

  return <Navigate to={`/work/${renamed[slug] || slug}`} replace />;
}
