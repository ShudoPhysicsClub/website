interface DescriptionCardProps {
  title: string;
  text: string;
}

const DescriptionCard = (prop: DescriptionCardProps) => {
  return (
    <div className="mt-10 relative z-10 items-center w-[100%] max-w-[960px] mx-auto px-[80px]">
      <h2 className={'text-left md:text-2xl leading-tight mb-4 font-bold text-2xl'}>{prop.title}</h2>

      <p className="text-lg">{prop.text}</p>
    </div>
  );
};

export default DescriptionCard;
