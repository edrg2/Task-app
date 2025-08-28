export const mockTasks = [
  {
    id: "1",
    content: "撰寫 PageLayout 的測試",
    isCompleted: true,
    project: {
      pName: "我的學習歷程",
      pIcon: "folder-open",
      pColor: "text-blue-500",
      pBgColor: "bg-blue-200",
    },
    promodoro: { estimated: 4, completed: 3 },
    note: true,
    remind: true,
    priority: "high",
    dueDate: true,
    tags: ["dafault", "A"],
  },
  {
    id: "2",
    content: "學習 D3.js 基礎",
    remind: true,
    subTasks: [1, 2],
    promodoro: { estimated: 5, completed: 1 },
    priority: "low",
    dueDate: true,
    tags: ["B"],
  },
];
