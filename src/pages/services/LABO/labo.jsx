import React, { useState, useEffect } from "react";
import Footer from "../../../components/footer";
import ScrollToTopButton from "../../../contexts/scrollTop";
import { useLocation } from "react-router-dom";
import LaboHero from "./labo_Hero";
import LaboService from "./labo_service";   

// Font utility function
const getFontClass = (language) => {
  return language === 'km'
    ? 'font-battambang khmer-font'
    : 'font-battambang english-font';
};

const LaboPage = () => {

  const [currentLanguage, setCurrentLanguage] = useState("km");
  
  
  const [isVisible, setIsVisible] = useState(false);
  
  const location = useLocation(); 

  const applyLanguageStyles = (language) => {
    document.documentElement.classList.remove('language-en', 'language-km');
    document.documentElement.classList.add(`language-${language}`);

    if (language === 'km') {
      document.body.style.fontFamily = "'Battambang', 'Khmer OS', system-ui, sans-serif";
      document.body.style.unicodeBidi = 'plaintext';
    } else {
      document.body.style.fontFamily = "system-ui, -apple-system, sans-serif";
      document.body.style.unicodeBidi = '';
    }
  };

 

  useEffect(() => {
   
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);



    const savedLanguage = localStorage.getItem("preferredLanguage") || 'km';
    setCurrentLanguage(savedLanguage);
    applyLanguageStyles(savedLanguage);

    
    return () => {
      
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, [location.pathname]); 


  return (
    <>
   <LaboHero currentLanguage={currentLanguage}/>
   <LaboService currentLanguage={currentLanguage} />
      <Footer currentLanguage={currentLanguage}/>
   
      <ScrollToTopButton isVisible={isVisible} />
    </>
  );
};

export default LaboPage;