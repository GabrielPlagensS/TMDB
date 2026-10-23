//#580081
function header() {
  return (
    <header className="bg-[#3B104F]">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-6">
        <div className="text-white flex gap-4 text-2xl">
          <a>Filme</a>
          <a>Series</a>
        </div>
        <div className="text-white flex gap-4 text-2xl">
          <a>Cadastro</a>
          <a>Login</a>
        </div>
      </div>
    </header>
  );
}

export default header;
