import { useLanguage } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const { lang, switchLanguage } = useLanguage();

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => switchLanguage("en")} disabled={lang === "en"}>
        EN
      </button>
      <button onClick={() => switchLanguage("id")} disabled={lang === "id"}>
        ID
      </button>
    </div>
  );
};

export default LanguageSwitcher;
