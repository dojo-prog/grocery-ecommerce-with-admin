import { valuePropositions } from "../../constants";

const ValuePropositionsSection = () => {
  return (
    <div className="flex flex-wrap justify-center gap-10">
      {valuePropositions.map((vp) => (
        <div
          key={vp.title}
          className="w-70 shrink-0 flex items-start p-5 border border-gray-200 rounded-lg shadow-md transition-transform duration-200 hover:scale-110 hover:-translate-y-5"
        >
          <div className="bg-primary/10 p-4 rounded-lg text-primary mr-3">
            <vp.icon size={30} />
          </div>

          <div>
            <p className="text-sm mb-1">{vp.title}</p>
            <p className="text-xs text-gray-400">{vp.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ValuePropositionsSection;
