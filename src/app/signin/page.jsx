"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRef, useState } from "react";

const Signin = () => {
  
  const [data, setData] = useState({ email: "", password: ""});

  const [emaiErr, setEmaiErr] = useState(true);


  const emailRef = useRef();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const checkEmail = (e) => {
    const valid = emailRegex.test(data.email);
    setEmaiErr(valid)
    if (!valid) {
      emailRef.current.classList.remove("border-green-500");
      emailRef.current.classList.remove("border-input");
      emailRef.current.classList.add("border-red-500");
    } else {
      emailRef.current.classList.remove("border-input");
      emailRef.current.classList.remove("border-red-500");
      emailRef.current.classList.add("border-green-500");
    }
  }

  const submit = (e) => {
    e.preventDefault();

    setEmaiErr(emailRegex.test(data.email));

    checkEmail();

    if (emaiErr) {
      console.log({ data })
    } else {

    }

  }
  return (
    <div className="grid grid-cols-2 h-screen">
      <div className="border">

      </div>
      <div className=" w-[70%] max-h-screen flex items-center mx-auto">
        <div className="w-full space-y-9">
          <h1 className="text-5xl font-extrabold text-center">sjnfkjsn</h1>
          <div className="border p-8 rounded-md shadow-md space-y-5">
            <div className="flex justify-between">
              <p className="font-semibold text-[22px]">Login</p>
              <p className="text-blue-500"><Link href="/signup">Signup</Link></p>
            </div>
            <form action="" className="grid gap-3 ">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input onBlur={checkEmail} onChange={(e) => setData({ ...data, email: e.target.value })} ref={emailRef} id="email" type="email" />
                {!emaiErr && <p className="text-red-500 text-xs">Enter valid email</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Password</Label>
                <Input onChange={(e) => setData({ ...data, password: e.target.value })}  id="password" type="password" />
              </div>
              <div className="text-center my-3"><Button onClick={submit} className={"bg-[#e619a1] cursor-pointer h-12 px-7 text-sm rounded-full font-semibold uppercase duration-300 hover:bg-[#b86a9e]"}>sign in</Button></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signin;