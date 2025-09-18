import iconC from "../assets/Union.svg";

export default function CTA() {
  return (
    <>
      <div className="pt-20 flex flex-col gap-2 w-10/12 m-auto">
        <div className="h-[544px] bgCTA flex flex-col justify-center items-center gap-[32px] py-[104px] px-[296px] relative">
          {/* Gradient Overlay Filter */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/30 to-black/20 rounded-3xl"></div>
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center items-center gap-[32px] text-center">
            <h2 className="TfCTA text-white">Have an idea? Let's talk.</h2>
            <p className="PfCTA text-white">
              Visually attractive design from concept to final result. We create
              solutions that are bold and forward-looking.
            </p>
            <button className="bg-white py-3 px-7 flex gap-2 items-center font-semibold text-black rounded-[39px] hover:bg-gray-100 transition-colors">
              <img src={iconC} alt="" />
              <span>Free Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
