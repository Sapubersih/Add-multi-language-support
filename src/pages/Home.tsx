import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";

const Home = () => {
  const { t } = useLanguage();

  return (
    <div style={{ padding: "20px" }}>
      <LanguageSwitcher />

      <h1>{t("welcome")}</h1>
      <p>{t("description")}</p>
    </div>
  );
};

export default Home;
