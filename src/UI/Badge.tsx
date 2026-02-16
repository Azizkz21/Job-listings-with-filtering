type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Badge({ children, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="group flex min-h-7 cursor-pointer items-center rounded-sm bg-grey200 px-2 py-1 text-xs text-primary transition hover:bg-primary"
    >
      <span className="font-bold group-hover:text-white">{children}</span>
    </button>
  );
}
