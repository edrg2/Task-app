import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { FormProvider, useForm } from "react-hook-form";
import { formatInTimeZone } from "date-fns-tz";
import FirstFolder from "./FirstFolder";

// Mock useFormContext
const Wrapper = ({ children, defaultValues = {} }) => {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

// Mock FontAwesomeIcon
vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

describe("FirstFolder 單元測試", () => {
  const openSelectModalMock = vi.fn();

  beforeEach(() => {
    openSelectModalMock.mockClear();
  });

  it("應正確渲染預設值", () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試是否渲染正確內容
    expect(screen.getByText("任務")).toBeInTheDocument(); // 主題預設
    expect(screen.getByText("添加標籤")).toBeInTheDocument(); // 標籤預設
    expect(screen.getByText("無")).toBeInTheDocument(); // 優先級預設
    expect(screen.getByText("設定次數")).toBeInTheDocument(); // 番茄鐘預設
    expect(screen.getByText("設定日期")).toBeInTheDocument(); // 截止日期預設
    expect(screen.getByText("設定提醒")).toBeInTheDocument(); // 提醒預設
  });

  it("當 project 變更後，應正確更新內容", () => {
    const defaultValues = {
      project: {
        pName: "我的專案",
        pColor: "text-blue-500",
        pBgColor: "bg-blue-100",
        pIcon: "star",
      },
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應正確渲染傳入值
    expect(screen.getByText("我的專案")).toBeInTheDocument();
    expect(screen.getByTestId("icon-star")).toBeInTheDocument();
    expect(screen.getByText("我的專案")).toHaveClass("text-blue-500");
  });

  it("當 tags 變更後，應正確更新內容", () => {
    const defaultValues = {
      tags: ["測試", "重要"],
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應將傳入值渲染成字串
    expect(screen.getByText("#測試 #重要")).toBeInTheDocument();
  });

  it("當 priority 變更成 high 後，應正確更新內容", () => {
    const defaultValues = {
      priority: "high",
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應正確渲染傳入值
    expect(screen.getByText("高優先級")).toBeInTheDocument();
    expect(screen.getByText("高優先級").closest("button")).toHaveClass(
      "bg-red-100"
    );
  });

  it("當 promodoro 變更後，應正確更新內容", () => {
    const defaultValues = {
      promodoro: { estimated: 3, duration: 25 },
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應正確渲染傳入值
    expect(screen.getByText("3 次, 25 分鐘")).toBeInTheDocument();
  });

  it("當 dueDate 變更後，應正確更新內容", () => {
    const mockDueDate = new Date("2025-11-15T00:00:00.000Z");
    const defaultValues = {
      dueDate: mockDueDate.toISOString(),
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應正確渲染日期格式
    expect(
      screen.getByText(formatInTimeZone(mockDueDate, "UTC", "MM-dd"))
    ).toBeInTheDocument();
  });

  it("當 remind 變更後，應正確更新內容", () => {
    const mockRemindDate = new Date("2025-12-25T10:30:00.000Z");
    const defaultValues = {
      remind: mockRemindDate.toISOString(),
    };
    render(
      <Wrapper defaultValues={defaultValues}>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    // 測試應正確渲染日期時間格式
    expect(
      screen.getByText(formatInTimeZone(mockRemindDate, "UTC", "MM-dd HH:mm"))
    ).toBeInTheDocument();
  });

  it("當 project 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const projectButton = screen.getByRole("button", {
      name: /任務|我的專案/i,
    });
    await userEvent.click(projectButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 project
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("project");
  });

  it("當 tags 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const tagsButton = screen.getByRole("button", { name: /添加標籤|#.+/i });
    await userEvent.click(tagsButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 tags
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("tags");
  });

  it("當 priority 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const priorityButton = screen.getByRole("button", {
      name: /高優先級|中優先級|低優先級|無/i,
    });
    await userEvent.click(priorityButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 priority
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("priority");
  });

  it("當 promodoro 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const promodoroButton = screen.getByRole("button", {
      name: /設定次數|.+次, .+分鐘/i,
    });
    await userEvent.click(promodoroButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 promodoro
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("promodoro");
  });

  it("當 dueDate 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const dueDateButton = screen.getByRole("button", {
      name: /設定日期|mock-date-.+/i,
    });
    await userEvent.click(dueDateButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 dueDate
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("dueDate");
  });

  it("當 remind 被按下時，應正確開啟相對應的 Modal", async () => {
    render(
      <Wrapper>
        <FirstFolder openSelectModal={openSelectModalMock} />
      </Wrapper>
    );

    const remindButton = screen.getByRole("button", {
      name: /設定提醒|mock-datetime-.+/i,
    });
    await userEvent.click(remindButton);

    // 測試應呼叫函式 1 次，且開啟的 Modal 為 remind
    expect(openSelectModalMock).toHaveBeenCalledTimes(1);
    expect(openSelectModalMock).toHaveBeenCalledWith("remind");
  });
});
