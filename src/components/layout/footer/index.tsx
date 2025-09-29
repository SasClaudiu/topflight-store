import FooterColumn from "./footer-column";
import FooterBottom from "./footer-bottom";
import { footerColumns, bottomLinks } from "./footer-data";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1d1d1f] text-[#a1a1a6] py-8">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {footerColumns.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>
        <FooterBottom links={bottomLinks} />
      </div>
    </footer>
  );
};

export default Footer;
