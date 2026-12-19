import "../homepage.css";
import { StorefrontShell } from "../components/storefront-shell";

// The storefront (homepage, Men, Women) lives under /home with its header and footer.
// The site root shows the coming-soon page on its own.
export default function StoreLayout({ children }: LayoutProps<"/home">) {
  return <StorefrontShell>{children}</StorefrontShell>;
}
