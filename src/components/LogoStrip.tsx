import Image, { type StaticImageData } from 'next/image';
import unWomen from '@/assets/partners/un-women.png';
import girlsWhoCode from '@/assets/partners/girls-who-code.png';
import womenInTech from '@/assets/partners/women-in-tech.png';
import womensWorldBanking from '@/assets/partners/womens-world-banking.png';
import womenForWomenInternational from '@/assets/partners/women-for-women-international.png';

interface PartnerLogo {
  src: StaticImageData;
  alt: string;
  className: string;
  imageClassName: string;
}

const partnerLogos: PartnerLogo[] = [
  {
    src: unWomen,
    alt: 'UN Women logo',
    className: 'w-[120px] h-[34.67px]',
    imageClassName: 'w-full h-full object-cover',
  },
  {
    src: girlsWhoCode,
    alt: 'Girls Who Code logo',
    className: 'w-[120px] h-[50.81px]',
    imageClassName: 'w-full h-full object-cover',
  },
  {
    src: womenInTech,
    alt: 'Women in Tech logo',
    className: 'w-[120px] h-[58.79px]',
    imageClassName: 'w-full h-full object-cover',
  },
  {
    src: womensWorldBanking,
    alt: "Women's World Banking logo",
    className: 'w-[120px] h-[49.06px] md:w-[140px] md:h-[57.24px]',
    imageClassName: 'w-full h-full object-cover',
  },
  {
    src: womenForWomenInternational,
    alt: 'Women for Women International logo',
    className: 'w-[120px] h-[23.03px] md:w-[303px] md:h-[58.17px]',
    imageClassName: 'w-full h-full object-contain',
  },
];

export function LogoStrip() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm text-gray-500 mb-12">Our partners</p>
        <div className="max-w-[1200px] mx-auto w-full rounded-[10px] overflow-x-clip relative flex items-center select-none touch-pan-y partner-ticker-mask">
          <div className="partner-ticker-track">
            {[0, 1, 2].map((copyIndex) => (
              <ul
                key={copyIndex}
                aria-hidden={copyIndex > 0 ? true : undefined}
                className="flex shrink-0 items-center list-none p-0 m-0 gap-[48px] pr-[48px] md:gap-[72px] md:pr-[72px]"
              >
                {partnerLogos.map((logo) => (
                  <li
                    key={`${copyIndex}-${logo.alt}`}
                    className={`relative shrink-0 ${logo.className}`}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      draggable={false}
                      className={logo.imageClassName}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
