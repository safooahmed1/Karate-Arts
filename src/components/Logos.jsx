import altall from "../assets/altall.png";
import kalo from "../assets/kalo.png";
import kinua from "../assets/kinua.png";
import krate from "../assets/krate.png";
import massui from "../assets/massui.png";
import tano from "../assets/tano.png";

export default function Logos() {
  return (
    <div className="flex gpa-[32px] py-[120px] px-[80px] ">
      <div className="w-10/12 flex flex-row m-auto gap-[64px] items-center ">
        <div id="left" className="w-1/2">
          <p className="Fcontent">
            We are passionate about creating visually stunning and functional
            solutions that communicate effectively. I have a keen eye for detail
            and a deep understanding of design principles, which I use to
            deliver projects that exceed my clients' expectations.
          </p>
        </div>
        <div id="right" className="w-1/2 pt-[32px] pb-[64px]">
          <div className=" grid gap-8 grid-cols-2">
            <img src={altall} alt="" />
            <img src={kinua} alt="" />
            <img src={kalo} alt="" />
            <img src={krate} alt="" />
            <img src={massui} alt="" />
            <img src={tano} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
