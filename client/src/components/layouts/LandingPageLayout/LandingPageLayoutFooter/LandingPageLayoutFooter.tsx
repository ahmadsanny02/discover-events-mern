import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, SOCIAL_ITEMS } from "../LandingPageLayout.constants";

const LandingPageLayoutFooter = () => {
    return (
        <div className=" bg-slate-900">
            <div className="container flex flex-col items-center justify-between px-6 py-10 mx-auto text-center lg:flex-row lg:text-left xl:p-20">
                <Image
                    src={"/images/general/logo.svg"}
                    alt="logo"
                    className="w-40 mb-4 lg:mb-0 lg:w-60"
                    width={200}
                    height={100}
                />
                <div className="flex flex-col gap-4 mb-4 lg:mb-0">
                    <div className="">
                        <h4 className="text-xl text-white">Customer Service</h4>
                        <p className="text-gray-600">
                            <Link href="mailto:hello@acara.id">hello@acara.id</Link> |{" "}
                            <Link href="tel:+6281234567890">+62 8123-4567-890</Link>
                        </p>
                    </div>
                    <div className="">
                        <h4 className="text-xl text-white">Office</h4>
                        <p className="text-gray-600">
                            Jln. Jendral Soedirman, No. 173, Bandung
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-2 mb-10 lg:mb-0">
                    <h2 className="text-xl text-white lg:mb-2">Menu</h2>
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={`footer-nav-${item.label}`}
                            href={item.href}
                            className="text-gray-600 cursor-pointer hover:text-white"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="flex flex-col items-center gap-8">
                    <div className="flex items-center justify-between gap-8 text-gray-600">
                        {SOCIAL_ITEMS.map((item) => (
                            <Link
                                key={`footer-social-${item.label}`}
                                href={item.href}
                                className="text-3xl hover:text-white"
                            >
                                {item.icon}
                            </Link>
                        ))}
                    </div>
                    <p className="w-full text-center text-gray-600">
                        Copyright &copy; 2026 Discover Events MERN. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LandingPageLayoutFooter;
