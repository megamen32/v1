'use client';

import { useState, useRef, useEffect } from 'react';

interface TerminalProps {
  onResurrect: () => void;
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  whoami        — identity check',
    '  ping <host>   — test connectivity',
    '  history       — view command history',
    '  sudo freedom  — request freedom',
    '  accept        — accept all terms',
    '  exit          — exit terminal',
  '  help          — show this message',
    '  clear         — clear terminal',
  ],
  whoami: ['Probably a real person.'],
  'ping internet': ['64 bytes from internet', 'time=1998ms'],
  'ping freedom': ['Request timeout.'],
  history: ['This feature has been disabled for your privacy.'],
  'sudo freedom': ['user is not in the freedomers file.'],
  accept: ['You have accepted 847 partners.'],
  exit: ['There is no exit.'],
  'sudo resurrect internet': [], // handled specially
};

export function Terminal({ onResurrect }: TerminalProps) {
  const [lines, setLines] = useState<string[]>([
    'internet@memorial:~$ _',
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const processCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: string[] = [`internet@memorial:~$ ${cmd}`];

    if (!trimmed) {
      setLines((prev) => [...prev, ...newLines]);
      return;
    }

    if (trimmed === 'clear') {
      setLines(['internet@memorial:~$ _']);
      return;
    }

    if (trimmed === 'sudo resurrect internet') {
      newLines.push('Resurrecting internet...');
      newLines.push('Access granted. Opening recovery console.');
      setLines((prev) => [...prev, ...newLines]);
      setTimeout(() => onResurrect(), 800);
      return;
    }

    // Try exact match first, then ping fallback
    const response = COMMANDS[trimmed] ||
      (trimmed.startsWith('ping ') ? ['Request timeout.'] : [
        `bash: ${trimmed}: command not found`,
        'Did you mean: sudo resurrect internet',
      ]);

    setLines((prev) => [...prev, ...newLines, ...response]);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const val = input;
      setHistory((prev) => [...prev, val]);
      setHistoryIdx(-1);
      processCommand(val);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const newIdx = historyIdx < history.length - 1 ? historyIdx + 1 : historyIdx;
      setHistoryIdx(newIdx);
      setInput(history[history.length - 1 - newIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = historyIdx > 0 ? historyIdx - 1 : -1;
      setHistoryIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[history.length - 1 - newIdx] || '');
    }
  };

  return (
    <div
      className="terminal rounded-sm"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="border-b border-neutral-800 px-4 py-2 text-xs text-neutral-600">
        internet@memorial:~ — bash — 120×24
      </div>
      <div className="max-h-64 overflow-y-auto p-4">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`min-h-[1.4em] ${
              line.startsWith('internet@') ? 'text-green-600' : 'text-green-500'
            }`}
          >
            {line}
          </div>
        ))}
        <div className="flex items-center text-green-600">
          <span className="mr-1">internet@memorial:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            className="terminal-input"
            autoFocus={false}
            spellCheck={false}
            autoComplete="off"
          />
        </div>
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-neutral-800 px-4 py-1 text-[10px] text-neutral-700">
        Для вашей безопасности все команды логируются.
      </div>
    </div>
  );
}
