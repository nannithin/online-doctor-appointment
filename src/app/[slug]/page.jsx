import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, IndianRupee, MapPin, Star } from "lucide-react";

export default async function ({ params }) {
    const { key } = await params;
    console.log(key);

    return (
        <div className="min-h-screen px-20 py-10 border">
            <h1 className="cursor-pointer flex items-center gap-2 text-[#e619a1]"><ArrowLeft size={17} /> Back to doctors</h1>
            <div className="w-full grid grid-cols-3 gap-5 my-10 items-start">
                <div className="col-span-2 shadow-md p-10 space-y-5">
                    <div className="flex items-center gap-8">
                        <div className="w-[120px] h-[120px] rounded-full border"></div>
                        <div className="space-y-3">
                            <h1 className="text-2xl font-bold">Dr. Yalakala Nithin</h1>
                            <p className="text-xl text-[#e619a1] font-medium">General</p>
                            <div className="flex gap-5">
                                <h1 className="flex items-center gap-1"><Star className="text-yellow-400" size={17} /> 4</h1>
                                 <h1 className="flex items-center gap-1"><Clock  className="text-[#e619a1]" size={17} /> 10 Years</h1>
                                  <h1 className="flex items-center gap-1"><IndianRupee className="text-blue-600" size={17} /> 500</h1>
                                  <h1 className="flex items-center gap-1"><MapPin className="text-green-500" size={17} /> KM Hospital</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold py-3">About</h1>
                        <p className="text-gray-500">Dr. Sarah Johnson is a renowned cardiologist with over 12 years of experience in treating complex cardiovascular conditions. She specializes in preventive cardiology, heart disease management, and advanced cardiac procedures.</p>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold py-3">Qualifications</h1>
                        <div className="grid grid-cols-2 gap-5">
                            <div className="flex items-center gap-3 py-3 px-4 bg-gray-100 rounded-[7px]">
                                <div className="w-2 h-2 rounded-full bg-[#e619a1]"></div>
                                MBBS
                            </div>
                            <div className="flex items-center gap-3 py-3 px-4 bg-gray-100 rounded-[7px]">
                                <div className="w-2 h-2 rounded-full bg-[#e619a1]"></div>
                                MD CARDIOLGY
                            </div>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold py-3">Languages Spoken</h1>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-[#e619a1] py-2 px-4 inline-block text-white rounded-full">Telugu</p>
                            <p className="bg-[#e619a1] py-2 px-4 inline-block text-white rounded-full">English</p>
                        </div>
                    </div>
                </div>
                <div className="shadow-md p-5 space-y-5">
                    <h1 className="text-xl font-bold">Book Appointment</h1>
                    <div>
                        <h1 className="text-[17px] font-bold py-1">Location</h1>
                        <p>KM Hospital</p>
                    </div>
                    <div>
                        <h1 className="text-[17px] font-bold py-1">Available Days</h1>
                        <div className="flex items-center gap-1">
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Mon</p>
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Tue</p>
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Wed</p>
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Thu</p>
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Fri</p>
                            <p className="px-2 py-1 rounded-md bg-gray-100 text-sm inline-block">Sat</p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-[17px] font-bold py-1">Consultation Fee</h1>
                        <p className="flex items-center gap-1 text-[#e619a1] text-xl font-semibold"><IndianRupee size={20} /> 500</p>
                    </div>
                    <Button size={"lg"} className={"w-full"}>Book Appointment</Button>
                </div>
            </div>
        </div>
    )
}