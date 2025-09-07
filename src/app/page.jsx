import Image from "next/image";
import mainbg from "../../public/mainbg.jpg"
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Search, Shield, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Background Image */}
      <div className="absolute h-screen w-full -z-10">
        <Image className="h-full w-full object-cover opacity-5" src={mainbg} alt="main" />
      </div>

      {/* Navbar */}
      <nav className="fixed z-10 h-[70px] px-28 w-full leading-[70px] flex justify-between border">
        <div className="flex items-center gap-9">
          <h1 className="font-semibold text-black text-[22px] px-5">Title</h1>
          <ul className="flex items-center gap-5 text-[16px] font-medium">
            <li>Home</li>
            <li>Find doctors</li>
            <li>Dashboard</li>
          </ul>
        </div>
        <div className="flex items-center gap-5">
          <li className="list-none text-[16px] font-medium">Help</li>
          <Button className="bg-[#e619a1]">My account</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center h-screen px-5 md:px-10 space-y-5">
        <h1 className="text-6xl font-bold">
          Your Health, <span className="text-[#e619a1]">Our Priority</span>
        </h1>
        <p className="text-foreground text-xl max-w-2xl">
          Connect with qualified doctors, book appointments instantly, and take control of your healthcare journey with our comprehensive medical platform.
        </p>
        <div className="flex gap-5 justify-center items-center">
          <Button size="lg">Find a Doctor <ArrowRight /></Button>
          <Button variant="outline" size="lg">Join now</Button>
        </div>
      </section>

      {/* Next Section */}
      <section className="bg-gray-100 pt-10">
        <h1 className="text-4xl font-bold text-center">Why Choose Us?</h1>
        <p className="text-foreground max-w-2xl text-center mx-auto mt-5 text-xl">We provide a seamless healthcare experience with cutting-edge technology and personalized care.</p>
        <div className="grid md:grid-cols-4 gap-14 px-28 py-20 ">
          <div className="bg-white p-8 rounded-md space-y-2">
            <div><Search size={45} className="text-[#e619a1]" /></div>
            <h1 className="text-[22px] font-medium">Find Doctors</h1>
            <p className="text-muted-foreground">Search and find qualified doctors by specialty, location, and availability.</p>
          </div>
          <div className="bg-white p-8 rounded-md space-y-2">
            <div><Calendar size={45} className="text-[#e619a1]" /></div>
            <h1 className="text-[22px] font-medium">Easy Booking</h1>
            <p className="text-muted-foreground">Book appointments instantly with real-time availability and confirmation.</p>
          </div>
          <div className="bg-white p-8 rounded-md space-y-2">
            <div><Shield size={45} className="text-[#e619a1]" /></div>
            <h1 className="text-[22px] font-medium">Secure & Private</h1>
            <p className="text-muted-foreground">Your medical information is protected with industry-standard security.</p>
          </div>
          <div className="bg-white p-8 rounded-md space-y-2">
            <div><Star size={45} className="text-[#e619a1]" /></div>
            <h1 className="text-[22px] font-medium">Quality Care</h1>
            <p className="text-muted-foreground">Connect with top-rated doctors and specialists in your area.</p>
          </div>
        </div>
        <div className="py-10 space-y-5 w-full bg-[#e619a1] text-center text-white">
          <h1 className="text-3xl font-bold text-center">Ready to Get Started ?</h1>
          <p className="text-xl">Join thousands of patients who trust us with their healthcare needs.</p>
          <Button size="lg" className={"bg-white text-[#e619a1] font-semibold"}>Get Started Today <ArrowRight /></Button>
        </div>
      </section>
    </div>
  );
}
