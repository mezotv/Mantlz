import React from 'react';
import Footer from '@/components/global/landing/footer'
import { Navbar } from '@/components/global/landing/navbar'
import { Container } from '@/components/global/landing/container'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-background">
        <Container>
          <Navbar />
        </Container>
      </div>
      <main className="pt-32 pb-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center px-4 py-10">
              <AlertCircle className="mx-auto text-red-500 w-16 h-16 mb-6" />
              <h1 className="text-4xl font-bold dark:text-gray-300 mb-4">Oops! Page Not Found</h1>
              <p className="dark:text-gray-300 mb-8">The page you&apos;re looking for seems to have wandered off. Don&apos;t worry, it happens to the best of us!</p>
              <Link 
                href="/" 
                className="h-10  p-2 text-lg bg-amber-500 text-black dark:text-white dark:border-background border   ring-2 ring-inset ring-white/20 transition-[filter] duration-200 hover:brightness-125 active:brightness-95 rounded-lg"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  )
}