// src/components/Console.jsx
import React, { useState, useEffect, useRef } from "react";
import Draggable from "react-draggable";
import { ledgerService } from "../services/ledgerService";

const PersonalConsole = () => {
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [history, setHistory] = useState([
    { type: "sys", content: "DEVLEDGER KERNEL v3.1.0..." },
    { type: "sys", content: "SYNCED WITH: Java LedgerModel (No Amount)" },
    { type: "sys", content: "Type 'help' for commands." },
  ]);

  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(-1);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const nodeRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // --- HELPER: Format List Output ---
  const formatLedgerTable = (data) => {
    if (!data || data.length === 0) return "Database is empty.";

    // Updated Headers to match new Model (ID | STATE | TITLE)
    let output = "ID   | STATE      | TITLE\n";
    output += "----------------------------------\n";

    data.forEach((entry) => {
      const id = entry.id.toString().padEnd(4, " ");
      // Truncate state to 10 chars for formatting
      const state = (entry.currentState || "N/A")
        .substring(0, 10)
        .padEnd(10, " ");
      const title = entry.title;
      output += `${id} | ${state} | ${title}\n`;
    });
    return output;
  };

  // --- COMMAND PROCESSOR ---
  const processCommand = async (rawInput) => {
    const args = rawInput.trim().split(" ");
    const cmd = args.shift().toLowerCase();

    switch (cmd) {
      case "help":
        return "COMMANDS:\n- ls : List entries\n- add <title> <desc> : Create entry\n- rm <id> : Delete entry\n- update <id> <state> <title> : Update status\n- clear : Clear terminal\n- exit : Close";

      case "ls":
      case "list": {
        try {
          const listData = await ledgerService.getAll();
          return formatLedgerTable(listData);
        } catch (error) {
          return `Error: ${error.message}`;
        }
      }

      case "add": {
        if (args.length < 2) return "Usage: add <title> <description>";
        const title = args[0];
        const description = args.slice(1).join(" ");
        try {
          const result = await ledgerService.add(title, description);
          return `SUCCESS: Entry [${result.id || "new"}] created as ACTIVE.`;
        } catch (error) {
          return `Error: ${error.message}`;
        }
      }

      case "rm":
      case "del": {
        if (args.length < 1) return "Usage: rm <id>";
        try {
          await ledgerService.delete(args[0]);
          return `Entry ${args[0]} deleted.`;
        } catch (error) {
          return `Error: ${error.message}`;
        }
      }

      case "update": {
        if (args.length < 3) return "Usage: update <id> <NEW_STATE> <title>";
        try {
          const upResult = await ledgerService.update(
            args[0],
            args[1],
            args[2],
          );
          return `SUCCESS: Entry [${upResult.id || args[0]}] state set to ${args[1]}.`;
        } catch (error) {
          return `Error: ${error.message}`;
        }
      }

      case "clear":
        setHistory([]);
        return null;

      case "exit":
        setIsOpen(false);
        return null;

      case "bio":
        return "IDENTITY: DevLedger Admin\nSTACK: Java Spring Boot + React Vite";

      default:
        return `Err: Command '${cmd}' not found. Type 'help'.`;
    }
  };

  const handleCommand = async (e) => {
    if (e.key === "Enter") {
      const trimmedCmd = input.trim();
      if (!trimmedCmd) return;

      setHistory((prev) => [
        ...prev,
        { type: "user", content: `> ${trimmedCmd}` },
      ]);
      setCmdHistory((prev) => [trimmedCmd, ...prev]);
      setHistoryPointer(-1);
      setInput("");

      const responseContent = await processCommand(trimmedCmd);

      if (responseContent !== null) {
        setHistory((prev) => [
          ...prev,
          { type: "sys", content: responseContent },
        ]);
      }
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyPointer < cmdHistory.length - 1) {
        const nextPtr = historyPointer + 1;
        setHistoryPointer(nextPtr);
        setInput(cmdHistory[nextPtr]);
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPointer > 0) {
        const nextPtr = historyPointer - 1;
        setHistoryPointer(nextPtr);
        setInput(cmdHistory[nextPtr]);
      } else {
        setHistoryPointer(-1);
        setInput("");
      }
    }
  };

  if (!isOpen)
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all z-[9999] cursor-pointer"
        style={{
          backgroundColor: "var(--nav-accent)",
          color: "var(--nav-text-inverted)",
        }}
      >
        <span className="font-mono font-bold text-xl">{">_"}</span>
      </button>
    );

  return (
    <Draggable nodeRef={nodeRef} handle=".drag-handle" bounds="body">
      <div
        ref={nodeRef}
        className="fixed top-24 left-10 w-full max-w-[480px] border rounded-2xl backdrop-blur-xl overflow-hidden z-[999] flex flex-col font-mono shadow-2xl"
        style={{
          backgroundColor: "var(--nav-bg-glass)",
          borderColor: "var(--nav-border)",
          color: "var(--nav-text-main)",
        }}
      >
        <div
          className="drag-handle p-4 flex justify-between items-center cursor-grab active:cursor-grabbing border-b"
          style={{
            backgroundColor: "var(--nav-surface)",
            borderColor: "var(--nav-border)",
          }}
        >
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-[10px] font-black tracking-[0.3em] opacity-50 uppercase">
            DevLedger_Console
          </span>
        </div>

        <div className="h-80 overflow-y-auto p-5 space-y-2 text-[13px] leading-relaxed select-text font-mono">
          {history.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "user"
                  ? "mt-4 mb-2 pl-2 border-l-2 border-[var(--nav-accent)]"
                  : "whitespace-pre-wrap opacity-90"
              }
            >
              <span
                style={{
                  color: line.type === "user" ? "var(--nav-accent)" : "inherit",
                }}
              >
                {line.content}
              </span>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div
          className="p-4 flex items-center gap-3 border-t"
          style={{
            backgroundColor: "var(--nav-surface)",
            borderColor: "var(--nav-border)",
          }}
        >
          <span
            style={{ color: "var(--nav-accent)" }}
            className="font-bold animate-pulse"
          >
            ❯
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            autoComplete="off"
            spellCheck="false"
            className="bg-transparent border-none outline-none flex-1 text-[13px]"
            placeholder="Execute command (try 'ls')..."
            style={{ color: "var(--nav-text-main)" }}
          />
        </div>
      </div>
    </Draggable>
  );
};

export default PersonalConsole;
