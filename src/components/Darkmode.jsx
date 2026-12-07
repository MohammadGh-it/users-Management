import { useDark } from "../hooks/useDarkMode";
import { PiMoonStarsLight } from "react-icons/pi";
import { LiaSunSolid } from "react-icons/lia";

const Darkmode = () => {
    const { setDark, setLight } = useDark();
    return (
        <span className=" cursor-pointer  transform  dark:rotate-90 transition-all">
            <PiMoonStarsLight className="dark:hidden  size-app_24" onClick={setDark} />
            <LiaSunSolid className=" hidden dark:inline size-app_24" onClick={setLight} />
        </span>
    );
};

export default Darkmode;
