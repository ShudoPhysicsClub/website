const ActivityTimeTable = () => {
  return (
    <section className="section-shell">
      <div className="card-surface overflow-hidden px-4 py-6 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-2 pb-6 text-slate-700 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-eyebrow text-slate-500">Schedule</p>
            <h2 className="section-heading">活動時間</h2>
            <p className="section-subtitle max-w-2xl">
              平日は毎日放課後に開室しています。作品制作や自主探究、公開イベントの準備など、思い思いのテーマで活動しています。
            </p>
          </div>
          <div className="text-sm font-medium text-slate-500">最終更新: 2025年4月</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[560px] w-full text-left text-base text-slate-700">
            <thead className="text-xs uppercase tracking-[0.3em] text-slate-400">
              <tr>
                <th className="py-3 pr-4 font-semibold">区分</th>
                <th className="py-3 pr-4 font-semibold">月</th>
                <th className="py-3 pr-4 font-semibold">火</th>
                <th className="py-3 pr-4 font-semibold">水</th>
                <th className="py-3 pr-4 font-semibold">木</th>
                <th className="py-3 font-semibold">金</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '開始', time: '16:30' },
                { label: '終了', time: '18:30' }
              ].map((row) => (
                <tr key={row.label} className="border-t border-slate-100">
                  <td className="py-4 pr-4 font-semibold text-slate-900">{row.label}</td>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <td key={`${row.label}-${index}`} className="py-4 pr-4 text-slate-700">
                      {row.time}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500 sm:hidden">※ 横方向にスクロールできます</p>
      </div>
    </section>
  );
};

export default ActivityTimeTable;
