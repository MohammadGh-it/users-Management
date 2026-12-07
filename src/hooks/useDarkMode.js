import { useCallback, useEffect } from "react"

export const useDark = () =>{
    const setDark = useCallback(()=>{
        localStorage.setItem("darkmode" , "1");
        document.body.classList.add("dark");
    },[]);

    const setLight = ()=>{
        localStorage.setItem("darkmode" , "0");
        document.body.classList.remove("dark");
    };

    const isDark = useCallback(()=>{
        const lastStatus = localStorage.getItem("darkmode");
        return Number(lastStatus);
    },[]);

    const initDarkMode = useCallback(()=>{
        if(isDark()) setDark();
    },[isDark,setDark]);

    useEffect(()=>{
        initDarkMode();
    },[initDarkMode]);

    return{
        setDark,
        setLight,
        isDark,
    };

};