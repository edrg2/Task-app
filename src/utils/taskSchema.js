import * as yup from "yup";

export const taskSchema = yup.object().shape({
  content: yup
    .string()
    .required("任務內容不能為空")
    .max(20, "任務內容不能超過 20 個字元"),
  isCompleted: yup.boolean().default(false),
  project: yup.object().shape({
    // 使用者不可調整
    pName: yup.string().required("主題名稱 異常").default("任務"),
    pIcon: yup.string().required("主題圖示 異常").default("inbox"),
    pColor: yup.string().required("主題顏色 異常").default("text-gray-600"),
    pBgColor: yup.string().required("主題背景顏色 異常").default("bg-gray-200"),
    id: yup.string().required("主題 ID 異常").default("default"),
  }),
  tags: yup.array().of(yup.string()).default([]),
  priority: yup
    .string()
    .oneOf(["none", "low", "medium", "high"], "優先級 異常")
    .default("none"),
  promodoro: yup // 使用者不可能調整到會出現錯誤
    .object()
    .shape({
      estimated: yup
        .number()
        .min(0, "預計番茄鐘次數應顯示負數 異常")
        .integer("預計番茄鐘次數應顯示整數 異常")
        .default(0),
      completed: yup
        .number()
        .min(0, "已完成番茄鐘次數應顯示負數 異常")
        .integer("已完成番茄鐘次數應顯示整數 異常")
        .default(0),
      duration: yup
        .number()
        .min(1, "番茄鐘持續時間不能小於 1 分鐘")
        .integer("番茄鐘持續時間必須是整數")
        .default(25),
    }),
  dueDate: yup.date().nullable().default(null), // 截止日期可以是 null
  remind: yup.date().nullable().default(null), // 提醒日期可以是 null
  subTasks: yup
    .array()
    .of(
      yup.object().shape({
        id: yup.string().required("子任務 ID 異常"), // 使用者不可調整
        content: yup
          .string()
          .required("子任務內容不能為空")
          .max(20, "子任務內容不能超過 20 個字元"),
        isCompleted: yup.boolean().default(false),
      })
    )
    .default([]),
  note: yup
    .string()
    .max(500, "備註不能超過 500 個字元")
    .nullable()
    .default(null),
});
