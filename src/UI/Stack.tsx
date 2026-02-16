type Props = {
  children: React.ReactNode;
};

export default function Stack({ children }: Props) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>;
}
