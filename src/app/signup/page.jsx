"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRef, useState } from "react";

const Signup = () => {
  
  const [data, setData] = useState({ email: "", name: "", password: "", cpass: "" });

  const [emaiErr, setEmaiErr] = useState(true);
  const [passErr, setPassErr] = useState(null);
  const [nameErr, setNameErr] = useState(true);
  const [cpassErr, setCpassErr] = useState(true);

  const emailRef = useRef();
  const passRef = useRef();
  const nameRef = useRef();
  const cpassRef = useRef();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validatePassword = (value) => {
    const errors = [];

    if (value.length < 8) {
      errors.push('Minimum 8 characters');
    }
    if (!/[A-Z]/.test(value)) {
      errors.push('At least one uppercase letter');
    }
    if (!/[a-z]/.test(value)) {
      errors.push('At least one lowercase letter');
    }
    if (!/[!@#$%^&*]/.test(value)) {
      errors.push('At least one special character (!@#$%^&*)');
    }
    return errors;
  };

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
  const checkPass = () => {
    const valid = validatePassword(data.password);
    setPassErr(valid)
    if (valid.length > 0) {
      passRef.current.classList.remove("border-green-500");
      passRef.current.classList.remove("border-input");
      passRef.current.classList.add("border-red-500");
    } else {
      passRef.current.classList.remove("border-input");
      passRef.current.classList.remove("border-red-500");
      passRef.current.classList.add("border-green-500");
    }
  }

  const checkName = () => {
    const valid = data.name.length > 5

    setNameErr(valid);
    if (!valid) {
      nameRef.current.classList.remove("border-green-500");
      nameRef.current.classList.remove("border-input");
      nameRef.current.classList.add("border-red-500");
    } else {
      nameRef.current.classList.remove("border-input");
      nameRef.current.classList.remove("border-red-500");
      nameRef.current.classList.add("border-green-500");
    }
  }

  const checkcPass = () => {
    const valid = data.cpass != "" && data.password == data.cpass
    setCpassErr(valid);
    if (!valid) {
      cpassRef.current.classList.remove("border-green-500");
      cpassRef.current.classList.remove("border-input");
      cpassRef.current.classList.add("border-red-500");
    } else {
      cpassRef.current.classList.remove("border-input");
      cpassRef.current.classList.remove("border-red-500");
      cpassRef.current.classList.add("border-green-500");
    }
  }


  const submit = (e) => {
    e.preventDefault();

    setEmaiErr(emailRegex.test(data.email));
    setPassErr(validatePassword(data.password));

    checkEmail();
    checkPass();
    checkName();
    checkcPass();

    if (emaiErr && passErr?.length == 0 ) {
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
              <p className="text-blue-500"><Link href="signin">Signin</Link></p>
            </div>
            <form action="" className="grid gap-3 ">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input onBlur={checkEmail} onChange={(e) => setData({ ...data, email: e.target.value })} ref={emailRef} id="email" type="email" />
                {!emaiErr && <p className="text-red-500 text-xs">Enter valid email</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Name</Label>
                <Input onBlur={checkName} onChange={(e) => setData({ ...data, name: e.target.value })} ref={nameRef} id="name" type="text" />
                {!nameErr && <p className="text-red-500 text-xs">Username was too small</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Password</Label>
                <Input onBlur={checkPass} onChange={(e) => setData({ ...data, password: e.target.value })} ref={passRef} id="password" type="password" />
                {passErr && <p className="text-red-500 text-xs">{passErr[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Password</Label>
                <Input onBlur={checkcPass} onChange={(e) => setData({ ...data, cpass: e.target.value })} ref={cpassRef} id="cpass" type="password" />
                {!cpassErr && <p className="text-red-500 text-xs">Password not matched</p>}
              </div>
              <div className="text-center my-3"><Button onClick={submit} className={"bg-[#e619a1] cursor-pointer h-12 px-7 text-sm rounded-full font-semibold uppercase duration-300 hover:bg-[#b86a9e]"}>signup</Button></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup;