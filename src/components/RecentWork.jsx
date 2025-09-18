import icon from "../assets/Vector.svg";
import icon2 from "../assets/arrow-up-right.svg";
import p1 from "../assets/image 13.png";
import p2 from "../assets/image 12.png";
import p3 from "../assets/Frame 38391.png";
import p4 from "../assets/Frame 3839.png";

export default function RecentWork() {
  return (
    <>
      <div className="pt-[40px] flex flex-col gap-[32px] w-10/12 m-auto">
        <div className="flex flex-col gap-[32px]">
          <div className="py-6">
            <div className="flex flex-row gap-2">
              <img src={icon} alt="" />
              <span className="hTitte">Recent Work</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 ">
            <div className="border-[2px] border-[#282828] rounded-[24px] ">
              <img className="rounded-t-[24px] " src={p1} alt="" />
              <div className="p-[40px]">
                <span className="imgF">Galaxia Branding</span>
              </div>
            </div>
            <div className="border-[2px] border-[#282828] rounded-[24px] ">
                <img className="rounded-t-[24px] "  src={p2} alt="" />
              <div className="p-[40px]">
                <span className="imgF">Galaxia Branding</span>
              </div>
            </div>
            <div className="border-[2px] border-[#282828] rounded-[24px] ">
              <img className="rounded-t-[24px] " src={p3} alt="" />
              <div className="p-[40px]">
                <span className="imgF">Galaxia Branding</span>
              </div>
            </div>
            <div className="border-[2px] border-[#282828] rounded-[24px] ">
              <img className="rounded-t-[24px] " src={p4} alt="" />
              <div className="p-[40px]">
                <span className="imgF">Galaxia Branding</span>
              </div>
            </div>
          </div>

          <div className=" flex justify-center btnL items-center ">
            <span className="btnF">View all work</span>
            <img src={icon2} alt="" />
          </div>
        </div>
      </div>
    </>
  );
}
