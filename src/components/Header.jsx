import Logo from "../assets/Branding.png";
import Hamburger from "../assets/Union.png";
import { GoPencil } from "react-icons/go";
import { GoCalendar } from "react-icons/go";

export default function Header() {
  return (
    <>
      <div className="py-12 gap-[8px] text-white  flex justify-center">
        <div className="rounded-[24px] border-[2px] border-[#282828] flex w-11/12 ">
          <div className="logo py-12 px-20 border-r-2 border-[#282828]">
            <img className="h-10 w-10" src={Logo} alt="" />
          </div>
          <div className="links flex flex-col w-full ">
            <div className="row01  flex felx-row items-center border-b-2 border-[#282828] justify-around h-1/2 ">
              <nav className="border-r-2 border-[#282828] w-9/12 h-full items-center flex justify-center ">
                <ul className="flex gap-10">
                  <li>Projects</li>
                  <li>About</li>
                  <li>Team</li>
                  <li>Contact</li>
                </ul>
              </nav>
              <div className="w-[232px] h-[56px] flex items-center justify-center ">
                <img src={Hamburger} alt="" />
              </div>
            </div>
            <div className="row02 flex flex-row items-center justify-around w-full h-1/2">
              <div className="flex flex-row items-center gap-2 border-r-2 border-[#282828] w-1/2 justify-center h-full ">
                <GoPencil />
                <span>Services</span>
              </div>
              <div className="flex flex-row items-center gap-2 w-1/2 justify-center">
                <GoCalendar />
                <span>Get in touch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
