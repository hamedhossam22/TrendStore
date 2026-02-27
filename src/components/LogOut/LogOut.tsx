"use client"
import React from 'react' 

import { DropdownMenuItem } from '../ui/dropdown-menu'
import { signOut } from 'next-auth/react'

export default function LogOut() {
  return <>
  
  <DropdownMenuItem
  onClick={() => signOut({ callbackUrl: "/" })}
  className="text-red-500 cursor-pointer"
>
  Logout
</DropdownMenuItem>
  </>
}
