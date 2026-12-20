export const RoundButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <button className="h-9 w-9 center rounded-full bg-brand-blue-50 text-brand-blue-950 hover:bg-brand-blue-200">
      {children}
    </button>
  );
};
