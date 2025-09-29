type FooterBottomLink = {
  label: string;
  href: string;
};

type FooterBottomProps = {
  links: FooterBottomLink[];
};

const FooterBottom: React.FC<FooterBottomProps> = ({ links }) => {
  return (
    <div className="mt-8 pt-4 border-t border-[#424245]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-[12px]">
          Copyright © 2025 TopFlight Store. All rights reserved.
        </p>
        <div className="flex gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterBottom;
