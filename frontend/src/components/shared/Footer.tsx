import { footerLinks, footerMainValues } from "../../constants";

const Footer = () => {
  return (
    <div className="mt-20 border-t border-gray-300 py-10">
      <div className="flex items-start">
        {/* Left Section */}
        <div className="mr-20 lg:mr-30">
          <h2 className="text-3xl text-primary mb-4">LOGO</h2>
          <div className="space-y-3">
            {footerMainValues.map((v) => (
              <div key={v.key} className="flex items-center">
                <v.icon size={15} className="text-primary mr-2" />
                <p className="text-xs">
                  {v.key}: <span className="text-gray-400">{v.value}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 hidden md:grid grid-cols-3 gap-10">
          {footerLinks.map((fl) => (
            <div key={fl.title} className="w-full">
              <h3 className="text-lg mb-4">{fl.title}</h3>

              <ul className="space-y-2">
                {fl.links.map((l) => (
                  <li
                    key={l.text}
                    className="text-xs text-gray-400 transition-all duration-150 hover:underline hover:text-black cursor-pointer"
                  >
                    {l.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <p className="text-sm text-gray-500 font-thin">© All rights reserved</p>
      </div>
    </div>
  );
};

export default Footer;
