import Logo from "../assets/logo.png";
import Email from "../assets/hello@Compser.io.png";
import { GoPencil } from "react-icons/go";
import facsbook from "../assets/soctionIcon/f.svg"
import instegram from "../assets/soctionIcon/i.svg"
import email from "../assets/soctionIcon/e.svg"
import twiter from "../assets/soctionIcon/t.svg"

export default function Footer() {
  return (
    <>
      <div className="py-12 px-8 w-full max-w-7xl mx-auto">
        <div className="border-2 border-[#282828] rounded-3xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Logo Section */}
            <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-[#282828] p-8 lg:p-12 flex items-center justify-center lg:justify-start">
              <img src={Logo} alt="Logo" className="" />
            </div>
            
            {/* Content Section */}
            <div className="flex-1">
              {/* Top Row */}
              <div className="border-b-2 border-[#282828] flex flex-col lg:flex-row">
                <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-[#282828] flex-1">
                  <nav className="flex flex-wrap gap-6 lg:gap-8 p-6 lg:p-8 justify-center lg:justify-start">
                    <a href="#" className="text-[#282828] hover:text-gray-600 transition-colors">Projects</a>
                    <a href="#" className="text-[#282828] hover:text-gray-600 transition-colors">About</a>
                    <a href="#" className="text-[#282828] hover:text-gray-600 transition-colors">Team</a>
                    <a href="#" className="text-[#282828] hover:text-gray-600 transition-colors">Contact</a>
                  </nav>
                </div>
                <div className="p-6 lg:p-8 flex items-center justify-center">
                  <img src={Email} alt="Email" className="" />
                </div>
              </div>
              
              {/* Bottom Row */}
              <div className="flex flex-col lg:flex-row">
                <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-[#282828] flex-1">
                  <div className="flex items-center gap-2 p-6 lg:p-8 justify-center lg:justify-start">
                    <GoPencil className="text-[#282828]" />
                    <span className="text-[#282828] font-medium">Services</span>
                  </div>
                </div>
                <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-[#282828] flex-1">
                  <nav className="flex gap-4 lg:gap-6 p-6 lg:p-8 justify-center">
                    <img src={facsbook} alt="Facebook" className="h-6 w-6 hover:opacity-70 transition-opacity cursor-pointer" />
                    <img src={instegram} alt="Instagram" className="h-6 w-6 hover:opacity-70 transition-opacity cursor-pointer" />
                    <img src={email} alt="Email" className="h-6 w-6 hover:opacity-70 transition-opacity cursor-pointer" />
                    <img src={twiter} alt="Twitter" className="h-6 w-6 hover:opacity-70 transition-opacity cursor-pointer" />
                  </nav>
                </div>
                <div className="p-6 lg:p-8 flex items-center justify-center">
                  <span className="Fcopyright">© 2088 Nayzak Design</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
