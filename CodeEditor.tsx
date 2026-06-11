"use client";

import { useState, useCallback, useRef } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { Play, RotateCcw, CheckCircle2, XCircle, ChevronDown, ChevronUp, Terminal } from "lucide-react";

interface Exercise {
  id: number;
  title: string;
  instructions: string;
  starterCode: string;
  solution: string;
  testCases: unknown;
  order: number;
}

interface CodeEditorProps {
  initialCode: string;
  language: string;
  exercises: Exercise[];
}

const langMap: Record<string, any> = {
  javascript: javascript(),
  python: python(),
  html: html(),
  css: css(),
};

export default function CodeEditor({ initialCode, language, exercises }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode || "");
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [activeExercise, setActiveExercise] = useState<number | null>(null);
  const [exerciseResults, setExerciseResults] = useState<Record<number, boolean>>({});
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const runCode = useCallback(() => {
    setIsRunning(true);
    setOutput([]);
    setError("");

    if (language === "html" || language === "css") {
      if (iframeRef.current) {
        const doc = iframeRef.current.contentDocument;
        if (doc) {
          doc.open();
          if (language === "css") {
            doc.write(`<style>${code}</style><div style="padding:20px;color:#fff;font-family:sans-serif;"><h1>معاينة CSS</h1><p>هذا نص تجريبي</p><button>زر تجريبي</button></div>`);
          } else {
            doc.write(code);
          }
          doc.close();
        }
      }
      setIsRunning(false);
      return;
    }

    const logs: string[] = [];
    const originalLog = console.log;

    try {
      if (language === "javascript") {
        const safeCode = code
          .replace(/console\.log/g, "__cm_log")
          .replace(/document\./g, "/* document blocked */")
          .replace(/window\./g, "/* window blocked */");

        const fn = new Function("__cm_log", safeCode);
        fn((...args: unknown[]) => {
          logs.push(args.map((a) => String(a)).join(" "));
        });
      } else if (language === "python") {
        logs.push("[Python] تنفيذ Python يتطلب خادماً. جرب الكود في بيئة Python محلية.");
        logs.push("");
        logs.push("الكود الذي كتبته:");
        logs.push(code);
      }
    } catch (err: any) {
      setError(err.message || "خطأ في التنفيذ");
    } finally {
      console.log = originalLog;
      setOutput(logs);
      setIsRunning(false);
    }
  }, [code, language]);

  const checkExercise = useCallback((exercise: Exercise) => {
    setIsRunning(true);
    setOutput([]);
    setError("");

    const logs: string[] = [];
    let passed = false;

    try {
      if (language === "javascript") {
        const safeCode = code
          .replace(/console\.log/g, "__cm_log")
          .replace(/document\./g, "/* document blocked */")
          .replace(/window\./g, "/* window blocked */");

        const fn = new Function("__cm_log", safeCode);
        fn((...args: unknown[]) => {
          logs.push(args.map((a) => String(a)).join(" "));
        });

        const testCases = Array.isArray(exercise.testCases) ? exercise.testCases : [];
        for (const tc of testCases) {
          if (tc.type === "output" && tc.expected) {
            const outputText = logs.join("\n").trim();
            if (outputText === tc.expected.trim()) {
              passed = true;
            }
          }
          if (tc.type === "contains" && tc.expected) {
            if (code.includes(tc.expected)) {
              passed = true;
            }
          }
        }
      } else {
        passed = code.trim().length > 0;
      }
    } catch (err: any) {
      setError(err.message || "خطأ في التنفيذ");
    }

    setOutput(logs);
    setExerciseResults((prev) => ({ ...prev, [exercise.id]: passed }));
    setIsRunning(false);
  }, [code, language]);

  const resetCode = () => {
    setCode(initialCode || "");
    setOutput([]);
    setError("");
    setExerciseResults({});
  };

  const loadExercise = (exercise: Exercise) => {
    setCode(exercise.starterCode);
    setActiveExercise(exercise.id);
    setOutput([]);
    setError("");
  };

  return (
    <div className="flex flex-col h-full bg-slate-950">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-300">{language === "javascript" ? "JavaScript" : language === "python" ? "Python" : language === "html" ? "HTML" : "CSS"}</span>
          <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400">محرر تفاعلي</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            إعادة
          </button>
          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            {isRunning ? "جاري التشغيل..." : "تشغيل"}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <CodeMirror
          value={code}
          height="100%"
          theme={vscodeDark}
          extensions={[langMap[language] || javascript()]}
          onChange={(value) => setCode(value)}
          className="h-full text-sm"
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightActiveLine: true,
            foldGutter: false,
          }}
        />
      </div>

      {/* Exercises Panel */}
      {exercises.length > 0 && (
        <div className="border-t border-slate-800">
          <div className="px-4 py-2 bg-slate-900 text-sm font-medium text-slate-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            التمارين
          </div>
          <div className="max-h-40 overflow-y-auto">
            {exercises.map((ex) => (
              <div key={ex.id} className="border-b border-slate-800 last:border-0">
                <button
                  onClick={() => setActiveExercise(activeExercise === ex.id ? null : ex.id)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-900/50 transition text-right"
                >
                  <div className="flex items-center gap-3">
                    {exerciseResults[ex.id] === true ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : exerciseResults[ex.id] === false ? (
                      <XCircle className="w-5 h-5 text-red-400" />
                    ) : (
                      <CircleIcon className="w-5 h-5 text-slate-600" />
                    )}
                    <span className="text-sm">{ex.title}</span>
                  </div>
                  {activeExercise === ex.id ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {activeExercise === ex.id && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-slate-400 mb-3">{ex.instructions}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => loadExercise(ex)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
                      >
                        تحميل الكود البدئي
                      </button>
                      <button
                        onClick={() => checkExercise(ex)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs transition border border-emerald-500/20"
                      >
                        تحقق من الحل
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Output */}
      <div className="border-t border-slate-800">
        <div className="px-4 py-2 bg-slate-900 text-sm font-medium text-slate-300 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          النتيجة
        </div>
        <div className="h-40 overflow-y-auto p-4 bg-slate-950 font-mono text-sm">
          {error && (
            <div className="text-red-400 mb-2">
              <span className="font-bold">خطأ:</span> {error}
            </div>
          )}
          {output.length === 0 && !error && (
            <div className="text-slate-600">اضغط "تشغيل" لرؤية النتيجة...</div>
          )}
          {output.map((line, i) => (
            <div key={i} className="text-slate-300">
              <span className="text-emerald-500 mr-2">{">"}</span>
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* HTML/CSS Preview */}
      {(language === "html" || language === "css") && (
        <div className="border-t border-slate-800">
          <div className="px-4 py-2 bg-slate-900 text-sm font-medium text-slate-300">المعاينة</div>
          <iframe
            ref={iframeRef}
            className="w-full h-48 bg-white"
            title="preview"
            sandbox="allow-scripts"
          />
        </div>
      )}
    </div>
  );
}

function CircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}
