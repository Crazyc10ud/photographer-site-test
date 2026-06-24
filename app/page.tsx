import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { photos } from "@/data/photos";

export default function HomePage() {
  const featuredPhotos = photos.slice(0, 6);
  const previewPhoto = photos.find((p) => p.category === "landscape");

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <HeroSection
        subtitle="摄影师"
        title="透过镜头\\n看见世界"
        tagline="每一帧都是故事的开始 — 用光影记录瞬间的美好"
        bgImage="https://picsum.photos/seed/hero/1920/1080"
        ctaText="探索作品"
        ctaLink="/portfolio"
      />

      {/* Featured Works — now uses 6 photos to fill the 3×2 grid */}
      <section className="py-24">
        <div className="page-container">
          <h2 className="section-title">精选作品</h2>
          <div className="grid grid-cols-3 gap-4 grid-rows-[300px_300px]">
            {featuredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className={`relative overflow-hidden cursor-pointer rounded-sm group ${
                  index === 0 ? "row-span-2" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    index === 0 ? "h-[616px]" : "h-[300px]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="font-[var(--font-heading)] text-xl font-normal">
                    {photo.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-[var(--color-bg-secondary)]">
        <div className="page-container">
          <div className="grid grid-cols-2 gap-24 items-center">
            <div className="relative h-[500px] overflow-hidden rounded-sm">
              <img
                src={
                  previewPhoto
                    ? previewPhoto.src
                    : "https://picsum.photos/seed/about/800/1000"
                }
                alt="About"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-[var(--font-heading)] text-5xl font-normal mb-6">
                关于我
                <span className="block w-[60px] h-0.5 bg-[var(--color-accent)] mt-4" />
              </h2>
              <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
                我是 Lumina，一名自由摄影师，专注于人像、风光和街拍摄影。
                自2018年开始摄影之旅，我一直致力于通过镜头捕捉生活中那些稍纵即逝的美好瞬间。
              </p>
              <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
                对我来说，摄影不仅是记录，更是一种表达。每一张照片都承载着拍摄时的情感与故事，
                我希望能通过我的作品，让观者感受到那一刻的温度。
              </p>
              <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
                曾为多家品牌和杂志供稿，作品多次在国内外摄影展中展出。
                目前常驻上海，欢迎约拍与合作。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — Fixed: using Link instead of <a> */}
      <section className="py-24 text-center">
        <div className="page-container">
          <h2 className="font-[var(--font-heading)] text-5xl font-normal mb-6">
            让我们一起创作
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-8 text-xl">
            无论是个人写真、商业拍摄还是活动记录，我都很乐意倾听你的想法。
          </p>
          <Link href="/contact" className="btn-primary">
            联系我
          </Link>
        </div>
      </section>
    </div>
  );
}
