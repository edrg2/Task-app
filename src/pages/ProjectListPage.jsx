import { useMemo } from "react";
import { useParams } from "react-router-dom";

export default function ProjectListPage() {
  const { projectType } = useParams();

  const listPages = useMemo(() => {
    switch (projectType) {
      case "personal":
        return <p>Personal Page</p>;
      case "team":
        return <p>Team Page</p>;
      default:
        return (
          // 默認顯示 Personal Page
          <p>Personal Page</p>
        );
    }
  }, [projectType]);

  return (
    <div>
      <p>{listPages}</p>
    </div>
  );
}
