import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskContent from "./TaskContent";

describe("TaskContent 單元測試", () => {
  it("應顯示正確的內容和標籤", () => {
    const content = "這是我的待辦事項";
    const tags = ["測試", "重要"];
    render(<TaskContent content={content} tags={tags} isCompleted={false} />);

    // 測試應有對應的 content
    expect(screen.getByText(content)).toBeInTheDocument();

    // 測試應有對應的 tags
    tags.forEach((tag) => {
      expect(screen.getByText(`#${tag}`)).toBeInTheDocument();
    });
  });

  it("isCompleted 為 true 時，內容應有刪除線樣式", () => {
    const content = "已完成的事項";
    render(<TaskContent content={content} tags={[]} isCompleted={true} />);
    const paragraph = screen.getByText(content);

    // 測試 content 應有刪除線，且顏色變淺
    expect(paragraph).toHaveClass("line-through");
    expect(paragraph).toHaveClass("text-textcolor-lighter");
  });

  it("isCompleted 為 false 時，內容應沒有刪除線樣式", () => {
    const content = "未完成的事項";
    render(<TaskContent content={content} tags={[]} isCompleted={false} />);
    const paragraph = screen.getByText(content);

    // 測試 content 不應有變化
    expect(paragraph).not.toHaveClass("line-through");
    expect(paragraph).toHaveClass("text-textcolor");
  });

  it("沒有標籤時，不應渲染標籤", () => {
    const content = "沒有標籤";
    render(<TaskContent content={content} tags={[]} isCompleted={false} />);

    // 測試應沒有井字符號
    expect(screen.queryAllByText(/#/)).toHaveLength(0);
  });
});
