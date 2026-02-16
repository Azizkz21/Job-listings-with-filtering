import Header from "./Header";

type Props = {
  children: React.ReactNode;
};

function Layout({ children }: Props) {
  return (
    <>
      <Header />
      <main className="grow px-3.5">{children}</main>
    </>
  );
}

export default Layout;
