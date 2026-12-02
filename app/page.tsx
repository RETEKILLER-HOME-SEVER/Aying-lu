import VideoBackground from "@/components/VideoBackground";
import Navbar from "@/components/Navbar";
import Drawer from "@/components/Drawer";
import AuthModal from "@/components/AuthModal";
import CheckoutModal from "@/components/CheckoutModal";
import Toast from "@/components/Toast";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import JadiBot from "@/components/JadiBot";
import Account from "@/components/Account";

export default function Home() {
  return (
    <>
      <VideoBackground />
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <JadiBot />
        <Account />
      </main>
      <footer className="px-4 pb-10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Zam Store · Mode demo, data tersimpan di browser.
      </footer>
      <Drawer />
      <AuthModal />
      <CheckoutModal />
      <Toast />
    </>
  );
}
