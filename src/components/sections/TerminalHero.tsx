"use client";

import { useEffect, useRef, useState, KeyboardEvent } from "react";
import { motion } from "framer-motion";
import {
  AI_PROMPT,
  BOOT_SEQUENCE,
  COMMANDS,
  LineKind,
  PROMPT,
  showProject,
} from "@/lib/terminal-commands";

// ─── Types ──────────────────────────────────────────────────────
type Mode = "command" | "ai";

interface TerminalLine {
  id: number;
  kind: LineKind;
  text: string;
}

interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

let _id = 0;
const uid = () => ++_id;

// ─── Line renderer ──────────────────────────────────────────────
function Line({ kind, text }: { kind: LineKind; text: string }) {
  switch (kind) {
    case "highlight":
      return <p className="font-semibold text-(--cyan)">{text || "\u00A0"}</p>;
    case "error":
      return <p className="text-red-400">{text || "\u00A0"}</p>;
    case "boot":
      return <p className="text-(--text-muted)">{text || "\u00A0"}</p>;
    case "system":
      return <p className="text-amber-400">{text || "\u00A0"}</p>;
    case "ai":
      return (
        <div className="flex gap-2">
          <span className="shrink-0 select-none text-violet-400">AI &gt;</span>
          <span className="min-w-0 whitespace-pre-wrap break-words text-violet-300">{text}</span>
        </div>
      );
    default:
      return <p className="text-(--text-base)">{text || "\u00A0"}</p>;
  }
}

// ─── Component ──────────────────────────────────────────────────
export default function TerminalHero() {
  const [lines, setLines]               = useState<TerminalLine[]>([]);
  const [input, setInput]               = useState("");
  const [cmdHistory, setCmdHistory]     = useState<string[]>([]);
  const [historyIdx, setHistoryIdx]     = useState(-1);
  const [ready, setReady]               = useState(false);
  const [mode, setMode]                 = useState<Mode>("command");
  const [streamingText, setStreamingText] = useState<string | null>(null);

  const aiHistory = useRef<AiMessage[]>([]);
  const inputRef  = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activePrompt = mode === "ai" ? AI_PROMPT : PROMPT;
  const isStreaming  = streamingText !== null;

  // ── Boot sequence ─────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      for (let i = 0; i < BOOT_SEQUENCE.length; i++) {
        await sleep(i === 0 ? 500 : 350);
        if (cancelled) return;
        setLines((prev) => [...prev, { id: uid(), kind: "boot", text: BOOT_SEQUENCE[i] }]);
      }
      await sleep(250);
      if (!cancelled) setReady(true);
    };
    run();
    return () => { cancelled = true; };
  }, []);

  // ── Scroll terminal container on new content ──────────────────
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, streamingText]);

  // ── Focus input once ready ────────────────────────────────────
  useEffect(() => {
    if (ready) inputRef.current?.focus();
  }, [ready]);

  // ── Keyboard handler ─────────────────────────────────────────
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (!isStreaming) submit(input.trim());
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIdx - 1, -1);
      setHistoryIdx(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    }
  };

  // ── Main submit dispatcher ────────────────────────────────────
  const submit = (cmd: string) => {
    if (!cmd) return;
    setCmdHistory((h) => [cmd, ...h]);
    setHistoryIdx(-1);
    setInput("");

    if (mode === "ai") {
      handleAiInput(cmd);
      return;
    }
    handleCommand(cmd);
  };

  // ── Command mode ─────────────────────────────────────────────
  const handleCommand = (cmd: string) => {
    const promptLine: TerminalLine = { id: uid(), kind: "prompt", text: cmd };

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "ask-ai") {
      setMode("ai");
      aiHistory.current = [];
      setLines((prev) => [
        ...prev,
        promptLine,
        { id: uid(), kind: "system", text: "⟡  Entering AI mode. Ask me anything about this developer." },
        { id: uid(), kind: "system", text: "   Type 'exit' or 'clear' to return to command mode." },
      ]);
      return;
    }

    const [verb, ...args] = cmd.toLowerCase().split(/\s+/);

    if (verb === "show" && args.length > 0) {
      const result = showProject(args[0]);
      const outputLines: TerminalLine[] = result
        ? result.map((l) => ({ id: uid(), kind: l.kind, text: l.text }))
        : [{ id: uid(), kind: "error", text: `show: unknown project '${args[0]}'  (type 'projects' to list all)` }];
      setLines((prev) => [...prev, promptLine, ...outputLines]);
      return;
    }

    const command = COMMANDS[verb];
    const outputLines: TerminalLine[] = command
      ? command.execute().map((l) => ({ id: uid(), kind: l.kind, text: l.text }))
      : [{ id: uid(), kind: "error", text: `command not found: ${cmd}  (type 'help' for a list)` }];

    setLines((prev) => [...prev, promptLine, ...outputLines]);
  };

  // ── AI mode input ─────────────────────────────────────────────
  const handleAiInput = (cmd: string) => {
    const promptLine: TerminalLine = { id: uid(), kind: "prompt", text: cmd };

    if (cmd === "exit") {
      setMode("command");
      aiHistory.current = [];
      setLines((prev) => [
        ...prev,
        promptLine,
        { id: uid(), kind: "system", text: "⟡  Exited AI mode. Back to command mode." },
      ]);
      return;
    }

    if (cmd === "clear") {
      setMode("command");
      aiHistory.current = [];
      setLines([]);
      return;
    }

    // Send to AI
    setLines((prev) => [...prev, promptLine]);
    streamAiResponse(cmd);
  };

  // ── Streaming call ────────────────────────────────────────────
  const streamAiResponse = async (message: string) => {
    setStreamingText("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: aiHistory.current }),
      });

      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      const reader  = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText  = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fullText += decoder.decode(value, { stream: true });
        setStreamingText(fullText);
      }

      // Commit to history + lines
      aiHistory.current = [
        ...aiHistory.current,
        { role: "user",      content: message  },
        { role: "assistant", content: fullText },
      ];
      setLines((prev) => [...prev, { id: uid(), kind: "ai", text: fullText }]);
    } catch {
      setLines((prev) => [
        ...prev,
        { id: uid(), kind: "error", text: "AI error: could not reach the agent. Check your API key." },
      ]);
    } finally {
      setStreamingText(null);
    }
  };

  // ── Render ────────────────────────────────────────────────────
  return (
    <section id="about" className="relative flex min-h-dvh flex-col items-center justify-center px-4 pt-20 pb-12 sm:px-6">

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mb-10 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-(--text-base) sm:text-6xl">
          Hi, I&apos;m{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(to right, var(--cyan), var(--purple))" }}
          >
            Nir
          </span>
          .
        </h1>
        <p className="mt-3 font-mono text-sm text-(--text-muted) sm:text-base">
          Full-stack developer &amp; builder.{" "}
          <span className="text-(--cyan)">I build things.</span>
        </p>
      </motion.div>

      {/* Terminal window */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
        className="w-full max-w-2xl cursor-text overflow-hidden rounded-xl border border-(--border-subtle) bg-[#060c15] shadow-[0_0_80px_rgba(0,217,255,0.05)]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-(--border-subtle) bg-[#08111e] px-4 py-3 select-none">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="mx-auto font-mono text-xs tracking-wider text-(--text-dim)">
            {mode === "ai" ? "portfolio — AI mode — 80×24" : "portfolio — bash — 80×24"}
          </span>
        </div>

        {/* Output area */}
        <div
          ref={scrollRef}
          className="h-64 overflow-y-auto overflow-x-hidden px-4 py-4 font-mono text-xs leading-5 sm:h-80 sm:px-5 sm:text-sm sm:leading-6"
        >
          {lines.map((line) =>
            line.kind === "prompt" ? (
              <div key={line.id} className="flex gap-2">
                <span className={`shrink-0 select-none ${mode === "ai" ? "text-violet-400" : "text-(--cyan)"}`}>
                  {line.kind === "prompt" && (aiHistory.current.length > 0 || mode === "command") ? activePrompt : PROMPT}
                </span>
                <span className="min-w-0 break-all text-(--text-base)">{line.text}</span>
              </div>
            ) : (
              <Line key={line.id} kind={line.kind} text={line.text} />
            )
          )}

          {/* Streaming AI response */}
          {isStreaming && (
            <div className="flex gap-2">
              <span className="shrink-0 select-none text-violet-400">AI &gt;</span>
              <span className="min-w-0 whitespace-pre-wrap break-words text-violet-300">
                {streamingText}
                <span className="animate-pulse">▋</span>
              </span>
            </div>
          )}

          {/* Live input row */}
          {ready && !isStreaming && (
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`shrink-0 select-none ${mode === "ai" ? "text-violet-400" : "text-(--cyan)"}`}>
                {activePrompt}
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-(--text-base) outline-none caret-cyan-400"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                aria-label="Terminal input"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="mt-5 font-mono text-xs text-(--text-dim)"
      >
        type <span className="text-(--cyan)">help</span> to explore &nbsp;↑
      </motion.p>
    </section>
  );
}

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}
