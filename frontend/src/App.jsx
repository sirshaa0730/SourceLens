import { useState } from "react";
import ReactMarkdown from "react-markdown";

import {
  Home,
  History,
  Bookmark,
  Settings,
  Moon,
  Globe,
  Mic,
  Paperclip,
  Send,
  Sparkles,
  FileText,
  ShieldCheck,
  Volume2,
  Square,
} from "lucide-react";

const languages = [
  { name: "English", native: "English", flag: "🇬🇧" },
  { name: "Bangla", native: "বাংলা", flag: "🇧🇩" },
  { name: "Hindi", native: "हिन्दी", flag: "🇮🇳" },
  { name: "Japanese", native: "日本語", flag: "🇯🇵" },
  { name: "Korean", native: "한국어", flag: "🇰🇷" },
  { name: "French", native: "Français", flag: "🇫🇷" },
  { name: "Chinese", native: "中文", flag: "🇨🇳" },
  { name: "Spanish", native: "Español", flag: "🇪🇸" },
];

const speechLanguages = {
  English: "en-US",
  Bangla: "bn-IN",
  Hindi: "hi-IN",
  Japanese: "ja-JP",
  Korean: "ko-KR",
  French: "fr-FR",
  Chinese: "zh-CN",
  Spanish: "es-ES",
};

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [languageOpen, setLanguageOpen] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Speech recognition is not supported in this browser."
      );
      return;
    }

    if (isListening) {
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang =
      speechLanguages[selectedLanguage.name] || "en-US";

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setError("");
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setQuestion(transcript);
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      setIsListening(false);

      if (event.error === "not-allowed") {
        setError(
          "Microphone permission was denied. Please allow microphone access in Chrome."
        );
      } else if (event.error === "no-speech") {
        setError(
          "I couldn't hear anything. Please try again."
        );
      } else {
        setError(
          "Something went wrong with voice input. Please try again."
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Remove Markdown formatting before sending text to speech.
  // The original Markdown is still used for displaying the answer.
  const cleanTextForSpeech = (text) => {
    return text
      .replace(/#{1,6}\s?/g, "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/_(.*?)_/g, "$1")
      .replace(/`{1,3}(.*?)`{1,3}/g, "$1")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .replace(/^\s*[-*+]\s+/gm, "")
      .replace(/^\s*\d+\.\s+/gm, "")
      .trim();
  };

  const speakAnswer = (text) => {
    if (!text) {
      return;
    }

    if (!window.speechSynthesis) {
      setError(
        "Text-to-speech is not supported in this browser."
      );
      return;
    }

    window.speechSynthesis.cancel();

    const speechText = cleanTextForSpeech(text);

    const utterance =
      new SpeechSynthesisUtterance(speechText);

    utterance.lang =
      speechLanguages[selectedLanguage.name] ||
      "en-US";

    utterance.rate = 0.95;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim() || loading) {
      return;
    }

    stopSpeaking();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: question.trim(),
            language: selectedLanguage.name,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to get an answer");
      }

      const data = await response.json();

      const generatedAnswer =
        data.answer || "";

      setAnswer(generatedAnswer);
      setSources(data.sources || []);

      if (generatedAnswer) {
        speakAnswer(generatedAnswer);
      }
    } catch (err) {
      console.error(err);

      setAnswer("");
      setSources([]);

      setError(
        "Unable to connect to SourceLens. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#f8f8ff] text-[#17172b] flex">

      {/* LEFT SIDEBAR */}

      <aside className="w-72 h-screen shrink-0 bg-white border-r border-[#ecebfa] p-6 flex flex-col">

        <div className="flex items-center gap-3 mb-10">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7655ed] to-[#9c7cff] flex items-center justify-center text-white shadow-lg shadow-purple-200">
            <Sparkles size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              SourceLens
            </h1>

            <p className="text-xs text-gray-500">
              Ask. Discover. Understand.
            </p>
          </div>

        </div>

        <nav className="space-y-2">

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#eeeaff] text-[#5638d8] font-medium">
            <Home size={20} />
            New Question
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700">
            <History size={20} />
            History
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700">
            <Bookmark size={20} />
            Saved
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700">
            <Settings size={20} />
            Settings
          </button>

        </nav>

        <div className="mt-auto">

          <div className="rounded-2xl border border-[#e8e5fa] bg-[#faf9ff] p-5 mb-6">

            <h2 className="font-semibold text-[#40328b] mb-3">
              About SourceLens
            </h2>

            <p className="text-sm text-gray-600 leading-6">
              Your AI research assistant.
              Get answers grounded in trusted documents.
            </p>

            <div className="mt-5 flex justify-center">

              <FileText
                size={70}
                strokeWidth={1}
                className="text-[#b7a7f8]"
              />

            </div>

          </div>

          <div className="flex items-center justify-between px-2">

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Moon size={18} />
              Dark mode
            </div>

            <div className="w-11 h-6 rounded-full bg-gray-300 p-1">
              <div className="w-4 h-4 rounded-full bg-white shadow" />
            </div>

          </div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="flex-1 min-w-0 h-screen flex flex-col">

        {/* HEADER */}

        <header className="h-24 shrink-0 bg-white border-b border-[#ecebfa] flex items-center justify-end px-8 gap-4">

          {/* LANGUAGE */}

          <div className="relative">

            <button
              type="button"
              onClick={() =>
                setLanguageOpen(!languageOpen)
              }
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#e2def8] bg-white hover:bg-[#faf9ff] transition"
            >

              <Globe
                size={18}
                className="text-[#6847df]"
              />

              <span>
                {selectedLanguage.native}
              </span>

              <span className="text-gray-400 text-xs ml-1">
                {languageOpen ? "▲" : "▼"}
              </span>

            </button>

            {languageOpen && (

              <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-[#e5e1f5] rounded-2xl shadow-xl p-2 z-50">

                {languages.map((language) => (

                  <button
                    key={language.name}
                    type="button"
                    onClick={() => {
                      setSelectedLanguage(language);
                      setLanguageOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition ${
                      selectedLanguage.name === language.name
                        ? "bg-[#eeeaff] text-[#5638d8]"
                        : "hover:bg-[#faf9ff] text-gray-700"
                    }`}
                  >

                    <span className="text-lg">
                      {language.flag}
                    </span>

                    <span className="flex-1">
                      {language.native}
                    </span>

                    {selectedLanguage.name ===
                      language.name && (
                      <span className="text-[#6847df]">
                        ✓
                      </span>
                    )}

                  </button>

                ))}

              </div>

            )}

          </div>

          {/* TOP VOICE */}

          <button
            type="button"
            onClick={handleVoiceInput}
            disabled={loading || isListening}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition ${
              isListening
                ? "bg-[#eeeaff] border-[#cfc5fa] text-[#5638d8] animate-pulse"
                : "border-[#ddd6f8] text-[#5638d8] hover:bg-[#faf9ff]"
            }`}
          >

            <Mic size={19} />

            {isListening
              ? "Listening..."
              : "Voice"}

          </button>

          <div className="w-11 h-11 rounded-full bg-[#e9e4ff] flex items-center justify-center font-semibold text-[#6847df]">
            S
          </div>

        </header>

        {/* SCROLLABLE CONTENT */}

        <div className="flex-1 overflow-y-auto">

          <div className="max-w-4xl mx-auto px-8 py-14">

            {/* HERO */}

            <div className="text-center mb-12">

              <h2 className="text-4xl font-bold tracking-tight">

                What can I help{" "}

                <span className="text-[#7655ed]">
                  you
                </span>{" "}

                find today?

              </h2>

              <p className="mt-3 text-gray-500">
                Ask anything about the documents.
                SourceLens will find the answers.
              </p>

            </div>

            {/* QUESTION */}

            {question && (

              <div className="flex justify-end mb-6">

                <div className="bg-[#eeeaff] text-[#30265f] px-6 py-4 rounded-2xl rounded-br-md max-w-xl">
                  {question}
                </div>

              </div>

            )}

            {/* LOADING */}

            {loading && (

              <div className="flex gap-4 mb-10">

                <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-[#7655ed] to-[#a68cff] text-white flex items-center justify-center">

                  <Sparkles size={19} />

                </div>

                <div className="bg-white border border-[#e9e7f5] rounded-2xl p-6 shadow-sm">

                  <div className="flex items-center gap-3">

                    <div className="flex gap-1">

                      <span className="w-2 h-2 rounded-full bg-[#7655ed] animate-bounce" />

                      <span className="w-2 h-2 rounded-full bg-[#7655ed] animate-bounce [animation-delay:150ms]" />

                      <span className="w-2 h-2 rounded-full bg-[#7655ed] animate-bounce [animation-delay:300ms]" />

                    </div>

                    <p className="text-gray-500">
                      Searching your documents...
                    </p>

                  </div>

                </div>

              </div>

            )}

            {/* ANSWER */}

            {answer && !loading && (

              <div className="flex gap-4 mb-10">

                <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-[#7655ed] to-[#a68cff] text-white flex items-center justify-center">

                  <Sparkles size={19} />

                </div>

                <div className="bg-white border border-[#e9e7f5] rounded-2xl p-6 shadow-sm max-w-2xl">

                  {/* AUDIO CONTROLS */}

                  <div className="flex justify-end gap-2 mb-3">

                    <button
                      type="button"
                      onClick={() =>
                        speakAnswer(answer)
                      }
                      className="p-2 rounded-xl text-[#6847df] hover:bg-[#f3f0ff] transition"
                      title="Listen to answer"
                    >
                      <Volume2 size={19} />
                    </button>

                    {isSpeaking && (

                      <button
                        type="button"
                        onClick={stopSpeaking}
                        className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition"
                        title="Stop speaking"
                      >
                        <Square size={17} />
                      </button>

                    )}

                  </div>

                  {/* MARKDOWN ANSWER */}

                  <div className="text-gray-700 leading-7">

                    <ReactMarkdown
                      components={{

                        h1: ({ children }) => (
                          <h1 className="text-xl font-bold text-[#30265f] mt-2 mb-4">
                            {children}
                          </h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="text-lg font-bold text-[#30265f] mt-5 mb-3">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="text-base font-bold text-[#30265f] mt-5 mb-2">
                            {children}
                          </h3>
                        ),

                        p: ({ children }) => (
                          <p className="mb-3">
                            {children}
                          </p>
                        ),

                        ul: ({ children }) => (
                          <ul className="list-disc ml-6 mb-4 space-y-1">
                            {children}
                          </ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="list-decimal ml-6 mb-4 space-y-1">
                            {children}
                          </ol>
                        ),

                        li: ({ children }) => (
                          <li className="pl-1">
                            {children}
                          </li>
                        ),

                        strong: ({ children }) => (
                          <strong className="font-semibold text-[#30265f]">
                            {children}
                          </strong>
                        ),

                      }}
                    >
                      {answer}
                    </ReactMarkdown>

                  </div>

                  {/* SOURCES */}

                  {sources.length > 0 && (

                    <div className="flex items-center gap-2 mt-6 text-xs text-gray-500">

                      <span className="px-3 py-1 rounded-full bg-green-50 text-green-700">
                        Sources
                      </span>

                      {sources.map((_, index) => (

                        <span
                          key={index}
                          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center"
                        >
                          {index + 1}
                        </span>

                      ))}

                    </div>

                  )}

                </div>

              </div>

            )}

            {/* QUESTION INPUT */}

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#e6e3f5] rounded-2xl shadow-sm p-4"
            >

              <div className="flex items-center gap-3">

                <Paperclip
                  size={20}
                  className="text-gray-400"
                />

                <input
                  type="text"
                  value={question}
                  onChange={(e) =>
                    setQuestion(e.target.value)
                  }
                  placeholder={
                    isListening
                      ? "Listening..."
                      : "Ask a question..."
                  }
                  className="flex-1 outline-none text-base bg-transparent"
                  disabled={loading}
                />

                {/* MICROPHONE */}

                <button
                  type="button"
                  onClick={handleVoiceInput}
                  disabled={loading || isListening}
                  className={`p-3 rounded-xl transition ${
                    isListening
                      ? "bg-[#eeeaff] text-[#5638d8] animate-pulse"
                      : "text-[#6847df] hover:bg-[#f3f0ff]"
                  } disabled:opacity-50`}
                  title={
                    isListening
                      ? "Listening..."
                      : "Speak your question"
                  }
                >

                  <Mic size={22} />

                </button>

                {/* SEND */}

                <button
                  type="submit"
                  disabled={
                    loading ||
                    !question.trim()
                  }
                  className="p-3 rounded-xl bg-[#f0edff] text-[#6847df] disabled:opacity-40"
                >

                  <Send size={20} />

                </button>

              </div>

            </form>

            {/* ERROR */}

            {error && (

              <p className="text-center text-sm text-red-500 mt-3">
                {error}
              </p>

            )}

            {/* DISCLAIMER */}

            <p className="text-center text-xs text-gray-400 mt-4">
              SourceLens can make mistakes.
              Please verify important information.
            </p>

            {/* FEATURES */}

            <div className="grid grid-cols-3 gap-4 mt-8">

              <FeatureCard
                icon={<Mic size={21} />}
                title="Voice Assistant"
                text="Ask questions using your voice"
              />

              <FeatureCard
                icon={<Globe size={21} />}
                title="Multilingual"
                text="Get answers in your preferred language"
              />

              <FeatureCard
                icon={<ShieldCheck size={21} />}
                title="Reliable Sources"
                text="Answers grounded in your documents"
              />

            </div>

          </div>

        </div>

      </main>

      {/* SOURCES SIDEBAR */}

      <aside className="w-80 h-screen shrink-0 overflow-y-auto bg-white border-l border-[#ecebfa] p-6 hidden xl:block">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-2">

            <FileText
              size={20}
              className="text-[#6847df]"
            />

            <h2 className="font-semibold text-lg">
              Sources
            </h2>

          </div>

          <span className="w-8 h-8 rounded-full bg-[#eeeaff] text-[#6847df] flex items-center justify-center text-sm">
            {sources.length}
          </span>

        </div>

        {sources.length === 0 ? (

          <div className="text-center py-10">

            <FileText
              size={42}
              strokeWidth={1}
              className="mx-auto text-[#c8bdf5] mb-4"
            />

            <p className="text-sm text-gray-400">
              Sources will appear here after you ask a question.
            </p>

          </div>

        ) : (

          sources.map((source, index) => (

            <SourceCard
              key={source.id || index}
              number={index + 1}
              title={source.document}
              score={source.score}
              text={source.text}
            />

          ))

        )}

      </aside>

    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}) {
  return (

    <div className="border border-[#e7e4f5] rounded-2xl bg-white p-4 flex gap-3">

      <div className="w-10 h-10 rounded-full bg-[#f0edff] text-[#6847df] flex items-center justify-center shrink-0">
        {icon}
      </div>

      <div>

        <h3 className="font-semibold text-sm">
          {title}
        </h3>

        <p className="text-xs text-gray-500 mt-1 leading-5">
          {text}
        </p>

      </div>

    </div>
  );
}

function SourceCard({
  number,
  title,
  score,
  text,
}) {
  return (

    <div className="border border-[#e7e4f5] rounded-2xl p-4 mb-4 bg-white">

      <div className="flex items-start gap-3">

        <span className="w-7 h-7 rounded-full bg-[#f0edff] text-[#6847df] flex items-center justify-center text-xs font-semibold shrink-0">
          {number}
        </span>

        <div className="min-w-0 flex-1">

          <h3 className="font-semibold text-sm break-words text-[#17172b]">
            {title}
          </h3>

          <span className="inline-block mt-3 px-2.5 py-1 rounded-full bg-purple-50 text-[#6847df] text-xs">
            Retrieved source
          </span>

          <div className="mt-3 max-h-52 overflow-y-auto pr-2 text-xs text-gray-500 leading-5">

            <ReactMarkdown
              components={{

                h1: ({ children }) => (
                  <h1 className="font-semibold text-gray-700 mb-2">
                    {children}
                  </h1>
                ),

                h2: ({ children }) => (
                  <h2 className="font-semibold text-gray-700 mt-3 mb-2">
                    {children}
                  </h2>
                ),

                h3: ({ children }) => (
                  <h3 className="font-semibold text-gray-700 mt-3 mb-2">
                    {children}
                  </h3>
                ),

                p: ({ children }) => (
                  <p className="mb-2">
                    {children}
                  </p>
                ),

                ul: ({ children }) => (
                  <ul className="list-disc ml-4 mb-2 space-y-1">
                    {children}
                  </ul>
                ),

                ol: ({ children }) => (
                  <ol className="list-decimal ml-4 mb-2 space-y-1">
                    {children}
                  </ol>
                ),

                li: ({ children }) => (
                  <li className="pl-1">
                    {children}
                  </li>
                ),

                strong: ({ children }) => (
                  <strong className="font-semibold text-gray-700">
                    {children}
                  </strong>
                ),

              }}
            >
              {text}
            </ReactMarkdown>

          </div>

          <div className="mt-3 pt-3 border-t border-[#f0eef8]">

            <p className="text-xs text-gray-400">
              Relevance score
            </p>

            <p className="text-xs font-medium text-[#6847df] mt-1">
              {Number(score).toFixed(4)}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;