import icon from "../assets/Vector.svg";
import icon2 from "../assets/arrow-up-right.svg";
import pr1 from "../assets/047a142e577b4dbb740eeff9746b63a4d1cbd6e1.png";
import pr2 from "../assets/4fb53ed78e2e1bfda9234f451b474dc442bd9eb8.png";
import pr3 from "../assets/image 14.png";
import pr4 from "../assets/image 15.png";
import pr5 from "../assets/Paste image-1.png";
import pr6 from "../assets/Paste image.png";

export default function OurTeam() {
  return (
    <>
      <div className="py-20 flex flex-col gap-8 w-10/12 m-auto">
        <div className="py-6">
          <div className="flex flex-row gap-2">
            <img src={icon} alt="" />
            <span className="hTitte">Our Team</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-8">
          <div className="col-span-2 h-[382px] laFont">
            We are passionate about creating visually stunning and functional
            solutions that communicate effectively.
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="prImg">
              <img src={pr1} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="prImg">
              <img src={pr2} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="flt">
              <img src={pr3} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="flt">
              <img src={pr4} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="flt">
              <img src={pr5} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
          <div className="w-[296px] h-[382px]  flex flex-col gap-6 border-[#282828] border-[2px] rounded-[24px] ">
            <div className="flt">
              <img src={pr6} alt="" />
            </div>
            <div className=" px-5">
              <h3 className="teemFont">Jocelyn Schleifer</h3>
              <p className="text-[#9D9FA1] teemFont ">Managing Director</p>
            </div>
          </div>
        </div>

        <div className=" flex justify-center btnL items-center ">
          <span className="btnF">See all members</span>
          <img src={icon2} alt="" />
        </div>
      </div>
    </>
  );
}
