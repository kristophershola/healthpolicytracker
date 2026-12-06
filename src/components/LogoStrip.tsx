import Image from 'next/image';
import eden from '@/assets/eden.webp';
import hrase from '@/assets/hrase.webp';
import microsoft from '@/assets/microsoftUntitled-design.webp';
import openai from '@/assets/openai.webp';
import radiant from '@/assets/radiant.webp';
import rarewox from '@/assets/rarewox.webp';

export function LogoStrip() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm text-gray-500 mb-12">
          Built by leaders and used by teams
        </p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={eden} alt="Eden" width={200} height={200} />
          </div>
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={hrase} alt="Hrasa" width={200} height={200} />
          </div>
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={microsoft} alt="Microsoft" width={200} height={200} />
          </div>
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={openai} alt="OpenAI" width={200} height={200} />
          </div>
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={radiant} alt="Radiant" width={200} height={200} />
          </div>
          <div className="opacity-40 hover:opacity-60 transition-opacity">
            <Image src={rarewox} alt="Rarewox" width={200} height={200} />
          </div>
        </div>
      </div>
    </section>
  );
}
