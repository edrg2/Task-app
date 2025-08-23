import { useMemo } from "react";
import { useParams } from "react-router-dom";
import CellTaskList from "../../components/common/CellTaskList";

export default function TaskViewPage() {
  const { viewType } = useParams();

  const viewPages = useMemo(() => {
    switch (viewType) {
      case "today":
        return <p>Today Page</p>;
      case "upcoming":
        return <p>Upcoming Page</p>;
      case "this-week":
        return <p>This Week Page</p>;
      case "done":
        return <p>Done Page</p>;
      default:
        return (
          // 默認顯示 Today Page
          <p>Today Page</p>
        );
    }
  }, [viewType]);

  return (
    <div>
      {viewPages}
      <CellTaskList />
    </div>
  );
}
