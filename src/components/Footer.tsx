const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="text-white p-4 shadow-md sticky mt-auto bg-black text-center">
      <h1>{`Copyright ${year} Shudo Physics Club`}</h1>
    </footer>
  );
};

export default Footer;
