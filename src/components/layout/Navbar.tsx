import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"; // Make sure to install sheet from shadcn

const Navbar = () => {
  const menuList = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Resume", href: "#resume" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="flex justify-between bg-black items-center text-white px-6 py-5 sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-black/90">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-tighter text-yellow-500">
        Amna Javaid
      </h1>

      {/* Desktop Navigation - Hidden on Mobile */}
      <div className="hidden md:block">
        <NavigationMenu>
          <NavigationMenuList className="gap-2">
            {menuList.map((item) => (
              <NavigationMenuItem key={item.name}>
                <NavigationMenuLink
                  href={item.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "bg-transparent text-white hover:text-yellow-500 focus:text-yellow-500 transition-colors cursor-pointer text-[13px] uppercase tracking-wider",
                  )}
                >
                  {item.name}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Mobile Navigation (Shadcn Sheet) - Hidden on Desktop */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button className="p-2 text-yellow-500">
              <Menu size={28} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-black border-l border-yellow-500/20 text-white w-[250px]"
          >
            <SheetHeader>
              <SheetTitle className="text-yellow-500 text-left text-xl font-bold mb-8">
                Menu
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 mt-4">
              {menuList.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg font-medium hover:text-yellow-500 transition-all border-b border-white/5 pb-2"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
