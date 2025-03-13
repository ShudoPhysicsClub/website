import PageProps from '@/prop';

const WIP = (prop: PageProps) => {
  return (
    <>
      <title>{`${prop.title} - 修道物理班`}</title>
      <meta content={`${prop.title} - 修道物理班`} property="og:title" />

      <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-gray-800 font-sans">
        <h1 className="text-4xl mb-4">現在整備中</h1>
        <p className="text-xl">このページは現在整備中です。しばらくお待ちください。</p>
      </div>
    </>
  );
};

export default WIP;
