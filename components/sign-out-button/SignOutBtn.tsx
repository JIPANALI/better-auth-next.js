"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Button } from '../ui/button'


const SignOutBtn = () => {
  const router = useRouter()
  const SignOutFn = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in"); // redirect to login page
        },
      },
    });
  }

  return (
    <Button onClick={SignOutFn}>Sign Out</Button>
  )
}

export default SignOutBtn