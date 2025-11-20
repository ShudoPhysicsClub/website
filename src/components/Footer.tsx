const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-slate-500">
      <div className="section-shell flex flex-col gap-4 py-8 text-center text-sm sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="font-medium text-slate-700">{'修道物理班 / Shudo Physics Club'}</p>
        <p>{`© ${year} Shudo Physics Club. All rights reserved.`}</p>
      </div>
    </footer>
  );
};

export default Footer;
