export const RoundButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <button className="h-9 w-9 center rounded-full bg-blue-50 text-blue-950 hover:bg-blue-200">
      {children}
    </button>
  );
};
