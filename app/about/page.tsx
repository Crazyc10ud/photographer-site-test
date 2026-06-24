const timeline = [
  {
    year: "2018",
    title: "摄影之路的开始",
    desc: "购入第一台相机，开始了摄影学习之旅。主要在街头和旅行中练习拍摄。",
  },
  {
    year: "2020",
    title: "自由摄影师",
    desc: "辞去原有工作，成为一名全职自由摄影师，专注于人像和活动摄影。",
  },
  {
    year: "2022",
    title: "国际出版",
    desc: "作品首次刊登在国际摄影杂志上，并获得了多个摄影奖项的认可。",
  },
  {
    year: "2024",
    title: "个人展览",
    desc: "在上海举办了首次个人摄影展「光影之间」，获得了广泛好评。",
  },
  {
    year: "至今",
    title: "持续创作",
    desc: "继续探索摄影的更多可能性，同时开设摄影工作坊，分享摄影心得。",
  },
];

const equipment = [
  {
    icon: "📷",
    title: "人像摄影",
    desc: "擅长环境人像、情绪写真的拍摄。善于捕捉人物的情感与气质。",
  },
  {
    icon: "🏔️",
    title: "风光摄影",
    desc: "热爱大自然，擅长风光与旅行摄影。足迹遍布国内外多个地区。",
  },
  {
    icon: "🏙️",
    title: "街拍摄影",
    desc: "善于发现城市中的细节与故事，用镜头记录市井生活的人文温度。",
  },
];

export default function AboutPage() {
  return (
    <div className="page-wrapper pt-[calc(70px+3rem)] pb-24">
      <div className="page-container">
        {/* Intro */}
        <div className="grid grid-cols-2 gap-24 items-start mb-24">
          <div className="relative h-[600px] overflow-hidden rounded-sm">
            <img
              src="https://picsum.photos/seed/photographer/800/1000"
              alt="摄影师"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="font-[var(--font-heading)] text-6xl font-light mb-8 leading-[1.2]">
              你好，我是<br />
              <span className="text-[var(--color-accent)]">Lumina</span>
            </h1>
            <p className="text-xl text-[var(--color-text-primary)] mb-6 leading-relaxed">
              一名热爱生活的自由摄影师，用镜头讲述属于你的故事。
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
              从2018年开始接触摄影，我便深深爱上了这门光影的艺术。最初只是用手机记录日常，
              后来逐渐深入，学习构图、用光、后期，最终成为一名全职摄影师。
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
              我相信每一张照片都有它的灵魂。无论是在繁华的街头、宁静的自然风光中，
              还是在充满情感的人像拍摄中，我始终追求捕捉那些最真实、最动人的瞬间。
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg mb-4 leading-relaxed">
              我的作品曾发表在《Vogue》、《国家地理》等多家媒体，并与众多品牌有过合作。
              但我最珍惜的，还是每一次与客户共同创作的愉快经历。
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="py-24">
          <h2 className="section-title">摄影历程</h2>
          <div className="relative max-w-[700px] mx-auto pl-10">
            <div className="absolute left-[15px] top-0 bottom-0 w-px bg-[var(--color-border)]" />
            {timeline.map((item, index) => (
              <div
                key={index}
                className="relative mb-12 pl-6"
              >
                <div className="absolute -left-[33px] top-[6px] w-[10px] h-[10px] rounded-full bg-[var(--color-accent)] border-2 border-[var(--color-bg)]" />
                <p className="font-[var(--font-heading)] text-base text-[var(--color-accent)] tracking-widest mb-1">
                  {item.year}
                </p>
                <h3 className="font-[var(--font-heading)] text-2xl font-normal mb-2">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment */}
        <div className="py-24 bg-[var(--color-bg-secondary)] -mx-8 px-8">
          <h2 className="section-title">设备与专长</h2>
          <div className="grid grid-cols-3 gap-6">
            {equipment.map((item) => (
              <div
                key={item.title}
                className="bg-[var(--color-surface)] p-8 border border-[var(--color-border)] rounded-sm text-center transition-colors duration-300 hover:border-[var(--color-accent)]"
              >
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="font-[var(--font-heading)] text-xl font-normal mb-3">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
