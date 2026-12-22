import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Modal from "./Modal";

function Harness({ onClose = () => {} }: { onClose?: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => { onClose(); setOpen(false); };
  return (
    <>
      <button onClick={() => setOpen(true)}>Open form</button>
      {open && (
        <Modal onClose={close} className="fixed inset-0">
          <div>
            <h3>Report incident</h3>
            <button onClick={close} aria-label="Close">x</button>
            <label>Location <input /></label>
            <button>Submit</button>
          </div>
        </Modal>
      )}
    </>
  );
}

describe("Modal", () => {
  it("is a modal dialog named after its heading", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByText("Open form"));
    const dialog = screen.getByRole("dialog", { name: "Report incident" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("moves focus to the first form field", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByText("Open form"));
    expect(screen.getByLabelText("Location")).toHaveFocus();
  });

  it("keeps Tab inside the dialog", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByText("Open form"));
    await userEvent.tab(); // Location -> Submit
    expect(screen.getByText("Submit")).toHaveFocus();
    await userEvent.tab(); // wraps to Close
    expect(screen.getByLabelText("Close")).toHaveFocus();
    await userEvent.tab({ shift: true }); // wraps back to Submit
    expect(screen.getByText("Submit")).toHaveFocus();
  });

  it("closes on Escape and returns focus to the opener", async () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    const opener = screen.getByText("Open form");
    await userEvent.click(opener);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("leaves Escape to a dialog stacked on top", async () => {
    const outer = vi.fn();
    const inner = vi.fn();
    render(
      <Modal onClose={outer} label="Outer">
        <button>Outer button</button>
        <Modal onClose={inner} label="Inner"><button>Inner button</button></Modal>
      </Modal>,
    );
    screen.getByText("Inner button").focus();
    await userEvent.keyboard("{Escape}");
    expect(inner).toHaveBeenCalledTimes(1);
    expect(outer).not.toHaveBeenCalled();
  });
});
