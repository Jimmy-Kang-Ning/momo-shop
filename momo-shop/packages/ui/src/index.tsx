const region = "m-3 rounded-xl border border-dashed border-[#e10e7a] bg-white p-4";

export const Header = () => {
  return <header className={`${region} min-h-[72px]`}>頁首</header>;
};

export const Main = () => {
  return <main className={`${region} min-h-[240px]`}>中間活動帶</main>;
};

export const FloatTools = () => {
  return <aside className={`${region} fixed top-24 right-3 w-[72px]`}>右側快捷</aside>;
};

export const HomeFooter = () => {
  return <footer className={`${region} min-h-[72px]`}>頁尾</footer>;
};

export const HomeScreen = () => {
  return (
    <>
      <Header />
      <Main />
      <FloatTools />
      <HomeFooter />
    </>
  );
};
