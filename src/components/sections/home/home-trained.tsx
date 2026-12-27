import { SITE } from "@/lib/data/site-constants";

export default function HomeTrained() {
  return (
    <section className="w-full py-[120px] max-lg:py-[70px] bg-[#101010] flex justify-center items-center flex-col">
      <div className="w-[90%] max-sm:w-[95%] flex flex-col gap-16 items-center">
        <div className="text-center w-full">
          <h2 className="font-sans text-[6vw] max-lg:text-[8vw] font-black text-white leading-none break-words">Trained. Placed. <span className="font-display italic">Proven.</span></h2>
          <p className="text-white/60 font-sans text-[20px] max-sm:text-[16px] mt-6 max-w-[700px] mx-auto">
            Since 2004, NIFS has turned classroom training into real industrial safety careers — trusted by {SITE.studentsPlaced} professionals and
            recruiters like Adani, L&T and GMR.
          </p>
        </div>

        <div className="grid grid-cols-3 max-lg:grid-cols-1 gap-6 w-full">
          <div className="trained-card relative overflow-hidden rounded-[48px] max-md:rounded-[32px] p-10 max-md:p-6 min-h-[480px] max-md:min-h-[380px] flex flex-col justify-between group shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              width={1024}
              height={768}
              src="/collaboration_bg.webp"
              srcSet="/collaboration_bg-mobile.webp 800w, /collaboration_bg.webp 1024w"
              sizes="(min-width: 1024px) 33vw, 100vw"
              alt="Acharya Nagarjuna University Collaboration"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/30" />
            <div className="relative z-10 flex flex-col justify-between h-full flex-1 gap-8 max-md:gap-4">
              <div className="flex justify-between items-center w-full">
                <div className="bg-white px-8 py-5 max-md:px-4 max-md:py-2.5 rounded-3xl shadow-2xl flex items-center justify-center h-28 max-md:h-16 w-48 max-md:w-32 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={112}
                    src="/images/logos/accreditations/acharya_nagaarjuna_university.jpg"
                    alt="Acharya Nagarjuna University Logo"
                    className="h-28 max-md:h-14 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-nifs-green bg-nifs-green/20 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  University
                </span>
              </div>
              <div>
                <h3 className="font-sans text-white text-[28px] max-md:text-[20px] font-bold leading-tight mb-3 max-md:mb-2">
                  Acharya Nagarjuna University
                </h3>
                <p className="text-white/80 text-[15px] leading-relaxed">
                  Official technical collaboration for B.Sc &amp; B.Sc (Honours) in Fire and Industrial Safety, diploma certifications, and faculty exchange
                  programs across Andhra Pradesh.
                </p>
              </div>
            </div>
          </div>

          <div className="trained-card relative overflow-hidden rounded-[48px] max-md:rounded-[32px] p-10 max-md:p-6 min-h-[480px] max-md:min-h-[380px] flex flex-col justify-between group shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              width={1024}
              height={768}
              src="/nsdc_bg.webp"
              srcSet="/nsdc_bg-720.webp 720w, /nsdc_bg.webp 1024w"
              sizes="(max-width: 767px) 240px, 33vw"
              alt="NSDC Training"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/30" />
            <div className="relative z-10 flex flex-col justify-between h-full flex-1 gap-8 max-md:gap-4">
              <div className="flex justify-between items-center w-full">
                <div className="bg-white px-8 py-5 max-md:px-4 max-md:py-2.5 rounded-3xl shadow-2xl flex items-center justify-center h-28 max-md:h-16 w-48 max-md:w-32 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={112}
                    src="/images/logos/accreditations/nsdc.png"
                    alt="NSDC Logo"
                    className="h-28 max-md:h-14 object-contain scale-[1.8] max-md:scale-100 transform transition-transform duration-300 group-hover:scale-[2.0]"
                  />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-nifs-red bg-nifs-red/20 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  NSDC
                </span>
              </div>
              <div>
                <h3 className="font-sans text-white text-[28px] max-md:text-[20px] font-bold leading-tight mb-3 max-md:mb-2">
                  Approved Training Partner
                </h3>
                <p className="text-white/80 text-[15px] leading-relaxed">
                  Affiliated as an approved vocational training partner of the National Skill Development Corporation (NSDC), elevating
                  safety compliance standards across India.
                </p>
              </div>
            </div>
          </div>

          <div className="trained-card relative overflow-hidden rounded-[48px] max-md:rounded-[32px] p-10 max-md:p-6 min-h-[480px] max-md:min-h-[380px] flex flex-col justify-between group shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              width={1024}
              height={768}
              src="/collaboration_bg.webp"
              srcSet="/collaboration_bg-mobile.webp 800w, /collaboration_bg.webp 1024w"
              sizes="(min-width: 1024px) 33vw, 100vw"
              alt="University Collaboration"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/30" />
            <div className="relative z-10 flex flex-col justify-between h-full flex-1 gap-8 max-md:gap-4">
              <div className="flex justify-between items-center w-full">
                <div className="bg-white px-8 py-5 max-md:px-4 max-md:py-2.5 rounded-3xl shadow-2xl flex items-center justify-center h-28 max-md:h-16 w-48 max-md:w-32 gap-4 max-md:gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="w-16 h-16 max-md:w-9 max-md:h-9 text-nifs-green"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                      fill="#26BE29"
                      fillOpacity="0.1"
                      stroke="#26BE29"
                      strokeWidth="1.5"
                    />
                    <path d="M12 6L4 10L12 14L20 10L12 6Z" stroke="#26BE29" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                      d="M6 11V14.5C6 15.5 9 17 12 17C15 17 18 15.5 18 14.5V11"
                      stroke="#26BE29"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-extrabold text-[12px] max-md:text-[10px] uppercase tracking-wider text-gray-800 leading-tight">
                    Univ<br />Collab
                  </span>
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-nifs-green bg-nifs-green/20 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  University
                </span>
              </div>
              <div>
                <h3 className="font-sans text-white text-[24px] max-md:text-[18px] font-bold leading-tight mb-4 max-md:mb-2">
                  Technical Collaboration With
                </h3>
                <ul className="text-white/90 text-[14px] space-y-3 font-semibold">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-nifs-green" />
                    Acharya Nagarjuna University
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-nifs-green" />
                    State Board of Technical Education AP
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
