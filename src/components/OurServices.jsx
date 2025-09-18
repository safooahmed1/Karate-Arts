import icon from "../assets/Vector.svg";
import { PiPlusBold } from "react-icons/pi";
import i1 from "../assets/Frame 38103 (2).png";
import i2 from "../assets/Frame 38103 (3).png";
import i3 from "../assets/Frame 38103 (4).png";
import i4 from "../assets/Frame 38103 (5).png";
import i5 from "../assets/Frame 38103.png";

export default function OurServices() {
  return (
    <>
      <div className="pb-[80px] flex flex-col gap-4 w-10/12 m-auto">
        <div className="py-6">
          <div className="flex flex-row gap-2">
            <img src={icon} alt="" />
            <span className="hTitte">Our Services</span>
          </div>
        </div>
        <div>
          <div className="rowS pe-3">
            <div className="flex flex-row items-center gap-8">
              <img src={i1} alt="" />
              <span className="Fcontent">Web & Mobile Design</span>
            </div>
            <PiPlusBold />
          </div>
          <div className="rowS pe-3">
            <div className="flex flex-row items-center gap-8">
              <img src={i2} alt="" />
              <span className="Fcontent">Brand Identity</span>
            </div>
            <PiPlusBold />
          </div>
          <div className="rowS pe-3">
            <div className="flex flex-row items-center gap-8">
              <img src={i3} alt="" />
              <span className="Fcontent">App Development</span>
            </div>
            <PiPlusBold />
          </div>
          <div className="rowS pe-3">
            <div className="flex flex-row items-center gap-8">
              <img src={i4} alt="" />
              <span className="Fcontent">Consultancy</span>
            </div>
            <PiPlusBold />
          </div>
          <div className="rowS pe-3">
            <div className="flex flex-row items-center gap-8">
              <img src={i5} alt="" />
              <span className="Fcontent">Packaging</span>
            </div>
            <PiPlusBold />
          </div>
        </div>
      </div>
    </>
  );
}
