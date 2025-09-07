"use client";

import CheckoutButton from "@/components/checkoutbtn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Calendar, NotepadText, UserRound } from "lucide-react";
import { useState } from "react";

export default function () {
    const [timeslot, setTimeslot] = useState('')
    return (
        <div className="py-10 px-20">
            <h1 className="cursor-pointer flex items-center gap-2 text-[#e619a1] pb-5"><ArrowLeft size={17} /> Back to Profile</h1>
            <div className="shadow-md max-w-2xl mx-auto p-5">
                <h1 className="font-bold text-2xl">Book Appointment</h1>
                <div>
                    <h1 className="flex items-center gap-2 font-semibold text-[18px] py-5"><UserRound size={18} /> Patient Information</h1>
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2" >
                            <Label>Firstname*</Label>
                            <Input type="text" />
                        </div>
                        <div className="space-y-2" >
                            <Label>Lastname*</Label>
                            <Input type="text" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label>Phone Number*</Label>
                            <Input type="number" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label>Email*</Label>
                            <Input type="email" />
                        </div>
                    </div>
                    <h1 className="flex items-center gap-2 font-semibold text-[18px] py-5"><Calendar size={18} /> Appointment Details</h1>
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2" >
                            <Label>Preferred Date*</Label>
                            <Input type="date" />
                        </div>
                        <div className="space-y-2" >
                            <Label>Timeslot*</Label>
                            <Select className="w-full" value={timeslot} onValueChange={setTimeslot}>
                                <SelectTrigger className="">
                                    <SelectValue placeholder="Select Timeslot" />
                                </SelectTrigger>
                                <SelectContent>

                                    {['9:00 AM', '10:00 AM', '11:00 AM'].map((specialty) => (
                                        <SelectItem key={specialty} value={specialty}>
                                            {specialty}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                    </div>
                    <h1 className="flex items-center gap-2 font-semibold text-[18px] py-5"><NotepadText size={18} /> Reason for Visit</h1>
                    <div className="w-full gap-5">
                        <div className="wfull space-y-2" >
                            <Label>Describe your symptoms or reason for consultation*</Label>
                            <textarea type="text" className="w-full border rounded-sm p-5 py-2 h-[100px]" />
                        </div>
                    </div>
                    <div className="p-5 my-5 rounded-md bg-[#e985c744]">
                        <Label>Important Notes: </Label>
                        <pre className="py-3">{`• Please arrive 15 minutes early
• Bring a valid ID and insurance card
• Carry previous medical reports if any`}
                        </pre>
                    </div>
                    <div className="py-5">
                        <CheckoutButton
                            items={[
                                { name: "T-Shirt", price: 2000, quantity: 1 },
                                { name: "Cap", price: 1500, quantity: 2 }
                            ]}
                        />

                    </div>
                </div>
            </div>

        </div>
    )
}