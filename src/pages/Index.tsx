import PageProps from '@/prop';

const Index = (prop: PageProps) => {
  return (
    <>
      <title>{`${prop.title} - 修道物理班`}</title>
      <meta content={`${prop.title} - 修道物理班`} property="og:title" />

      <section className="bg-gradient-to-tl from-white via-gray-100 to-blue-200 relative w-full h-screen">
        <div className="relative z-10 flex items-center justify-center text-center px-6">
          <div>
            <h1 id="index-title" className="text-6xl md:text-6xl mt-[25vh] font-bold leading-tight mb-4">
              修道物理班 / ShudoPhysicsClub
            </h1>
            {/* <!-- <p id = "index-subtitle" className="text-lg md:text-xl mb-8"> /  / e-sports</p> --> */}

            <ul className="index-subtitle text-lg md:text-xl mb-8">
              <li className="inline-block pl-10 pr-10">ドローンサッカー</li>
              <li className="inline-block pl-10 pr-10">プログラミング</li>
              <li className="inline-block pl-10 pr-10">e-sports</li>
            </ul>
          </div>
        </div>

        <h1 className="text-center text-6xl md:text-2xl mt-[25vh] leading-tight mb-4">テスト期間が空けたら更新します。班長</h1>
      </section>
    </>
  );
};

export default Index;
