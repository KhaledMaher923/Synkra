import { useTheme } from "../../context/ThemeContext.jsx";
import OpsIntelligenceVisual from "./OpsIntelligenceVisual.jsx";
import OpsIntelligenceContent from "./OpsIntelligenceContent.jsx"

export default function OpsIntelligenceSection() {
    const { theme } = useTheme();

    return (
        <section
            className={`p-8 lg:p-16 ${
            theme === "dark" ? "bg-dark-theme text-semi-white" : "bg-light-theme text-dark-theme"
            }`}
        >
            <div className="flex flex-col lg:flex-row items-center gap-12">
            <OpsIntelligenceVisual />
            <OpsIntelligenceContent />
            </div>
        </section>
    );
}

