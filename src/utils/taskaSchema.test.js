import { describe, it, expect } from "vitest";
import { taskSchema } from "./taskSchema";

describe("taskSchema 單元測試", () => {
  it("應該驗證有效的任務資料，並應用預設值", async () => {
    const validTask = {
      content: "這是一個測試任務",
    };
    const result = await taskSchema.validate(validTask);

    // 測試屬性應皆為預設值
    expect(result).toEqual({
      content: "這是一個測試任務",
      isCompleted: false,
      project: {
        pName: "任務",
        pIcon: "inbox",
        pColor: "text-gray-600",
        pBgColor: "bg-gray-200",
        id: "default",
      },
      tags: [],
      priority: "none",
      promodoro: { duration: 25, completed: 0, estimated: 0 },
      dueDate: null,
      remind: null,
      subTasks: [],
      note: null,
    });
  });

  it("應在 content 缺失時拋出錯誤", async () => {
    const invalidTask = {};

    // 測試應拋出 contest 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "任務內容不能為空"
    );
  });

  it("應在 content 超過 20 個字元時拋出錯誤", async () => {
    const invalidTask = {
      content: "這是一個非常非常長的任務內容，肯定會超過二十個字元。",
    };

    // 測試應拋出 contest 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "任務內容不能超過 20 個字元"
    );
  });

  it("應驗證 isCompleted 為布林值", async () => {
    const taskWithCompletion = {
      content: "完成的任務",
      isCompleted: true,
    };
    const result = await taskSchema.validate(taskWithCompletion);

    // 測試 isCompleted 應為 true
    expect(result.isCompleted).toBe(true);

    const taskWithIncompletion = {
      content: "未完成的任務",
      isCompleted: false,
    };
    const result2 = await taskSchema.validate(taskWithIncompletion);

    // 測試 isCompleted 應為 false
    expect(result2.isCompleted).toBe(false);
  });

  it("應驗證有效的 project 資料並應用預設值", async () => {
    const taskWithProject = {
      content: "帶有專案的任務",
      project: {}, // 空物件會應用預設值
    };
    const result = await taskSchema.validate(taskWithProject);

    // 測試 project 會使用預設值
    expect(result.project).toEqual({
      pName: "任務",
      pIcon: "inbox",
      pColor: "text-gray-600",
      pBgColor: "bg-gray-200",
      id: "default",
    });
  });

  it("應驗證 tags 欄位為字串陣列或空陣列", async () => {
    const taskWithTags = {
      content: "有標籤的任務",
      tags: ["work", "test"],
    };
    const result = await taskSchema.validate(taskWithTags);

    // 測試 tags 會有輸入值
    expect(result.tags).toEqual(["work", "test"]);

    const taskWithEmptyTags = {
      content: "空標籤的任務",
      tags: [],
    };
    const result3 = await taskSchema.validate(taskWithEmptyTags);

    // 測試 tags 會有預設值
    expect(result3.tags).toEqual([]);
  });

  it("應驗證 priority 欄位是 'none', 'low', 'medium', 'high' 之一", async () => {
    const taskWithHighPriority = {
      content: "高優先級任務",
      priority: "high",
    };
    const result = await taskSchema.validate(taskWithHighPriority);

    // 測試 priority 是否為指定設定值
    expect(result.priority).toBe("high");

    const taskWithInvalidPriority = {
      content: "無效優先級任務",
      priority: "very-high", // 無效值
    };

    // 測試應拋出 priority 錯誤
    await expect(taskSchema.validate(taskWithInvalidPriority)).rejects.toThrow(
      "優先級 異常"
    );
  });

  it("應驗證有效的 promodoro 資料並應用預設值", async () => {
    const taskWithPromodoro = {
      content: "帶番茄鐘的任務",
      promodoro: {}, // 空物件會應用預設值
    };
    const result = await taskSchema.validate(taskWithPromodoro);

    // 測試 promodoro 會有預設值
    expect(result.promodoro).toEqual({
      estimated: 0,
      completed: 0,
      duration: 25,
    });
  });

  it("應在 promodoro.estimated 為負數時拋出錯誤", async () => {
    const invalidTask = {
      content: "無效番茄鐘預計次數",
      promodoro: {
        estimated: -1,
      },
    };
    // 測試應拋出 promodoro 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "預計番茄鐘次數應顯示負數 異常"
    );
  });

  it("應在 promodoro.duration 小於 1 時拋出錯誤", async () => {
    const invalidTask = {
      content: "無效番茄鐘持續時間",
      promodoro: {
        duration: 0,
      },
    };

    // 測試應拋出 promodoro 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "番茄鐘持續時間不能小於 1 分鐘"
    );
  });

  it("應驗證 dueDate 和 remind 欄位為日期或 null", async () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);

    const taskWithDates = {
      content: "有截止日期和提醒的任務",
      dueDate: futureDate,
      remind: futureDate,
    };
    const result = await taskSchema.validate(taskWithDates);

    // 測試 dueDate & remind 會有輸入值
    expect(result.dueDate).toEqual(futureDate);
    expect(result.remind).toEqual(futureDate);

    const taskWithoutDates = {
      content: "沒有日期任務",
      dueDate: null,
      remind: null,
    };
    const result2 = await taskSchema.validate(taskWithoutDates);

    // 測試 dueDate & remind 會有預設值
    expect(result2.dueDate).toBeNull();
    expect(result2.remind).toBeNull();
  });

  it("應驗證 subTasks 欄位為子任務陣列或 null", async () => {
    const taskWithSubTasks = {
      content: "有子任務的任務",
      subTasks: [
        { id: "sub1", content: "第一個子任務", isCompleted: false },
        { id: "sub2", content: "第二個子任務", isCompleted: true },
      ],
    };
    const result = await taskSchema.validate(taskWithSubTasks);

    // 測試 subTasks 會有輸入值
    expect(result.subTasks).toEqual([
      { id: "sub1", content: "第一個子任務", isCompleted: false },
      { id: "sub2", content: "第二個子任務", isCompleted: true },
    ]);

    const taskWithoutSubTasks = {
      content: "沒有子任務的任務",
      subTasks: [],
    };
    const result2 = await taskSchema.validate(taskWithoutSubTasks);

    // 測試 subTasks 會有預設值
    expect(result2.subTasks).toEqual([]);
  });

  it("應在子任務 content 缺失時拋出錯誤", async () => {
    const invalidTask = {
      content: "帶有問題子任務的任務",
      subTasks: [{ id: "sub1", isCompleted: false }], // content 缺失
    };

    // 測試應拋出 subTasks 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "子任務內容不能為空"
    );
  });

  it("應在子任務 content 超過 20 個字元時拋出錯誤", async () => {
    const invalidTask = {
      content: "帶有過長子任務內容的任務",
      subTasks: [
        {
          id: "sub1",
          content: "這是一個非常非常長的子任務內容，肯定會超過二十個字元。",
          isCompleted: false,
        },
      ],
    };

    // 測試應拋出 subTasks 錯誤
    await expect(taskSchema.validate(invalidTask)).rejects.toThrow(
      "子任務內容不能超過 20 個字元"
    );
  });

  it("應驗證 note 欄位為字串或 null，且不超過 500 個字元", async () => {
    const taskWithNote = {
      content: "有備註的任務",
      note: "這是一個簡短的備註。",
    };
    const result = await taskSchema.validate(taskWithNote);

    // 測試 subTasks 會有輸入值
    expect(result.note).toBe("這是一個簡短的備註。");

    const taskWithoutNote = {
      content: "沒有備註的任務",
      note: null,
    };
    const result2 = await taskSchema.validate(taskWithoutNote);

    // 測試 subTasks 會有預設值
    expect(result2.note).toBeNull();

    const longNote = "a".repeat(501); // 501 個 'a'
    const invalidTaskWithLongNote = {
      content: "備註過長的任務",
      note: longNote,
    };

    // 測試應拋出 note 錯誤
    await expect(taskSchema.validate(invalidTaskWithLongNote)).rejects.toThrow(
      "備註不能超過 500 個字元"
    );
  });

  it("應驗證包含所有有效欄位的完整任務資料", async () => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const fullValidTask = {
      content: "這是一個完整的測試任務",
      isCompleted: true,
      project: {
        pName: "個人專案",
        pIcon: "star",
        pColor: "text-blue-500",
        pBgColor: "bg-blue-100",
        id: "personal",
      },
      tags: ["tag1", "tag2"],
      priority: "medium",
      promodoro: {
        estimated: 5,
        completed: 2,
        duration: 30,
      },
      dueDate: futureDate,
      remind: now,
      subTasks: [
        { id: "subA", content: "子任務 A", isCompleted: false },
        { id: "subB", content: "子任務 B", isCompleted: true },
      ],
      note: "這是一個詳細的任務備註，用於測試備註功能，它可以包含一些額外的信息。",
    };

    const result = await taskSchema.validate(fullValidTask);

    // 測試所有屬性應正確傳入
    expect(result).toEqual(fullValidTask);
  });
});
