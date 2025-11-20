const DescriptionCard = ({ title, text }: DescriptionCardProps) => {
  return (
    <article className="card-surface px-6 py-7 sm:px-8 sm:py-9">
      <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">{title}</h2>
      {text ? (
        <p className="mt-4 text-base leading-relaxed text-slate-600">{text}</p>
      ) : (
        <p className="mt-4 text-base text-slate-500">{'近日公開予定のコンテンツです。'}</p>
      )}
    </article>
  );
};

interface DescriptionCardProps {
  title: string;
  text?: string;
}

export default DescriptionCard;
