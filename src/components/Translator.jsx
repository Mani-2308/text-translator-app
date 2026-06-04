import { useState } from "react";
import LanguageSelect from "./LanguageSelect";
import { translateText } from "../services/translateApi";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("te");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) {
      alert("Please enter some text");
      return;
    }

    try {
      setLoading(true);

      const translatedText = await translateText(
        text,
        language
      );

      setResult(translatedText);
    } catch (error) {
      console.error(error);
      alert("Translation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl">
  <h1 className="text-3xl font-bold text-center mb-6">
    Text Translator
  </h1>

  {/* Input Box */}
  <textarea
    rows="6"
    value={text}
    onChange={(e) => setText(e.target.value)}
    placeholder="Type your text in English..."
    className="w-full border border-gray-300 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  {/* Output Box */}
  <textarea
    rows="6"
    value={result}
    readOnly
    placeholder="Translated text will appear here..."
    className="w-full mt-4 border border-gray-300 rounded-lg p-4 resize-none bg-gray-50"
  />

  <div className="flex justify-between items-center mt-4">
    <LanguageSelect
      language={language}
      setLanguage={setLanguage}
    />

    <button
      onClick={handleTranslate}
      disabled={loading}
      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
    >
      {loading ? "Translating..." : "Translate"}
    </button>
  </div>
</div>
);
}

export default Translator;