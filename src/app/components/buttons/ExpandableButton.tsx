import Globe from "../svgs/Globe";

export const ExpandableButton = () => {
  return (
    <div>
      <div className="flex flex-col">
        <button className="h-9 w-9 center rounded-full border-2 border-brand-blue-950 bg-brand-gray-200 text-[0.85rem] font-bold uppercase text-brand-blue-950 min-[820px]:h-12 min-[820px]:w-12 min-[820px]:text-base">
          <Globe className="m-auto" />
        </button>{" "}
        <button className="h-9 w-9 center rounded-full border-2 border-brand-blue-950 bg-brand-gray-200 text-[0.85rem] font-bold uppercase text-brand-blue-950 min-[820px]:h-12 min-[820px]:w-12 min-[820px]:text-base">
          <Globe className="m-auto" />
        </button>
      </div>
      <button className="h-9 w-9 center rounded-full border-2 border-brand-blue-950 bg-brand-gray-200 text-[0.85rem] font-bold uppercase text-brand-blue-950 min-[820px]:h-12 min-[820px]:w-12 min-[820px]:text-base">
        <Globe className="m-auto" />
      </button>
    </div>
  );
};
