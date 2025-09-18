import Video from "../assets/Video.png";

export default function Hero() {
  return (
    <div className="m-auto">
      <div className="w-[1440px] flex flex-col gap-[72px] pb-[40px] ">
        <p className="Fhero">Krate design and motion studio</p>
        <img className="" src={Video} alt="" />
      </div>
    </div>
  );
}
