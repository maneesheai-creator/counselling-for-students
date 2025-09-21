import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-3xl text-center p-8 rounded-2xl shadow-lg bg-white">
        <h1 className="text-3xl font-bold mb-2">Dropout Defenders</h1>
        <p className="text-slate-600 mb-6">
          AI-based Dropout Prediction & Counselling System — Smart India Hackathon 2025
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/login" className="px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
            Get Started
          </Link>
          <a href="#features" className="px-6 py-2 rounded-lg border">See features</a>
        </div>

        <section id="features" className="mt-8 text-left">
          <h3 className="font-semibold">Features</h3>
          <ul className="list-disc pl-5 text-slate-600">
            <li>Student risk scoring (early warning)</li>
            <li>CSV bulk upload & predictions</li>
            <li>Counselling recommendations & scheduling</li>
            <li>Analytics dashboard & reports</li>
            <li>Role-based access for admin / counsellor / faculty</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
