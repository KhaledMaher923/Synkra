
import FAQItem from "./FAQItem.jsx";
import FAQHeader from "./FAQHeader.jsx";
import {useTheme} from "../../context/ThemeContext.jsx";

export function FAQSection({title,subtitle,QAList}){
    const {theme} = useTheme();
    return (
        <section className={`p-8 flex flex-col items-center gap-12 ${theme==='dark'? 'bg-dark-theme text-semi-white':'bg-light-theme text-dark-theme'} lg:p-16`}>
            <FAQHeader title={title} subtitle={subtitle}/>
            <ul className='flex flex-col gap-5 w-full'>
                {QAList.map((AQObj)=>{
                    return (
                        <li key={AQObj.id}>
                            <FAQItem {...AQObj}/>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}