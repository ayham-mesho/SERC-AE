import { useTranslations } from "next-intl";
import Link from "next/link";
import Lang from "../Lang/Lang";
import Image from "next/image";
import logo from "@/images/logo.svg";
import { usePathname } from "next/navigation";

const Index = (props) => {
  const { locale, openSidebar } = props;
  const t = useTranslations("common");
  const path = usePathname();
  return (
    <header className="fixed -top-2 left-0 w-full z-50 overflow-hidden bg-white">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between flex-wrap  px-4">
          <Link
            href={`/${locale}`}
            className={`py-4 ${path === `/${locale}` && "font-bold text-blue"}`}
          >
            <Image
              src={logo}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="150"
              height="150"
              loading="lazy"
              className="mb-2 w-36"
            />
          </Link>
          <div className="flex items-center justify-center flex-wrap gap-8">
            <Lang locale={locale} />
            <button
              className="flex items-start justify-center flex-col"
              onClick={openSidebar}
            >
              <span className="w-8 h-1 bg-gray-500 mb-2"></span>
              <span className="w-8 h-1 bg-gray-500 mb-2"></span>
              <span className="w-8 h-1 bg-gray-500 mb-2"></span>
            </button>
          </div>
        </nav>
      </div>
      <hr className="absolute bottom-0 left-0 h-2 bg-[#E8242A] w-1/4" />
      <hr className="absolute bottom-0 left-1/4 h-2 bg-[#14A652] w-1/4" />
      <hr className="absolute bottom-0 left-2/4 h-2 bg-gray-50 w-1/4" />
      <hr className="absolute bottom-0 left-3/4 h-2 bg-black w-1/4" />
    </header>
  );
};

export default Index;
