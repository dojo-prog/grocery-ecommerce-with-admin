import { valuePropositions } from "../../constants";

const ValuePropositionsSection = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
      {valuePropositions.map((vp) => (
        <div
          key={vp.title}
          className="max-w-80 w-full flex items-start p-5 border border-gray-200 rounded-lg shadow-md transition-transform duration-150 hover:scale-110 hover:-translate-y-5"
        >
          <div className="bg-primary/10 p-4 rounded-lg text-primary mr-3">
            <vp.icon size={30} />
          </div>

          <div>
            <p className="text-sm mb-2">{vp.title}</p>
            <p className="text-xs text-gray-400">{vp.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ValuePropositionsSection;
