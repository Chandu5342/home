"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../contexts/LanguageContext"
import { useAuth } from "../contexts/AuthContext"
import SignupModal from "../modals/SignupModal"
import LoginModal from "../modals/LoginModal"
import { ChefHat, Truck, ShoppingBag, Star, Clock, Shield, Globe } from "lucide-react"

export default function Landing() {
  const { t, language, changeLanguage } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showSignup, setShowSignup] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [signupRole, setSignupRole] = useState("customer")

  const handleRoleSignup = (role) => {
    setSignupRole(role)
    setShowSignup(true)
  }

  // Navigate after render when we have a user with a valid role.
  useEffect(() => {
    if (user?.role) {
      navigate(`/${user.role}/dashboard`)
    }
  }, [user, navigate])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <ChefHat className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              <span className="text-xl font-bold">{t("app.name")}</span>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-border bg-surface text-sm"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>

              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 text-sm font-medium text-text hover:text-primary transition-colors"
              >
                {t("auth.login")}
              </button>
              <button
                onClick={() => handleRoleSignup("customer")}
                className="px-4 py-2 text-sm font-medium text-white rounded-lg transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {t("auth.signup")}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-balance">{t("app.tagline")}</h1>
              <p className="text-xl text-text-secondary mb-8 text-pretty">
                Connect with talented home chefs in your neighborhood and enjoy authentic, homemade meals delivered
                fresh to your door.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => handleRoleSignup("customer")}
                  className="px-6 py-3 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:opacity-90 hover:scale-105"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <ShoppingBag className="h-5 w-5" />
                  Order Food
                </button>
                <button
                  onClick={() => handleRoleSignup("homemaker")}
                  className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 border-2 transition-all hover:bg-surface"
                  style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
                >
                  <ChefHat className="h-5 w-5" />
                  Become a HomeMaker
                </button>
                <button
                  onClick={() => handleRoleSignup("driver")}
                  className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 border-2 transition-all hover:bg-surface"
                  style={{ borderColor: "var(--color-secondary)", color: "var(--color-secondary)" }}
                >
                  <Truck className="h-5 w-5" />
                  Join as Driver
                </button>
              </div>
            </div>

            <div className="relative animate-fade-in">
              <img
                src="/delicious-homemade-food-spread.jpg"
                alt="Delicious homemade food"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: "var(--color-accent)" }}>
                    <Star className="h-6 w-6" style={{ color: "var(--color-primary)" }} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">4.9</div>
                    <div className="text-sm text-text-secondary">Average Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Customers */}
            <div className="bg-white p-8 rounded-2xl shadow-sm animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="p-3 rounded-xl w-fit mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <ShoppingBag className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Customers</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Browse Menus</h4>
                    <p className="text-sm text-text-secondary">Explore homemade dishes from local chefs</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Place Order</h4>
                    <p className="text-sm text-text-secondary">Select your favorites and checkout</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Enjoy!</h4>
                    <p className="text-sm text-text-secondary">Fresh homemade food delivered to your door</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For HomeMakers */}
            <div className="bg-white p-8 rounded-2xl shadow-sm animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="p-3 rounded-xl w-fit mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <ChefHat className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <h3 className="text-2xl font-bold mb-4">For HomeMakers</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Create Menu</h4>
                    <p className="text-sm text-text-secondary">List your best homemade dishes</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Accept Orders</h4>
                    <p className="text-sm text-text-secondary">Receive orders from hungry customers</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Earn Money</h4>
                    <p className="text-sm text-text-secondary">Turn your passion into profit</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Drivers */}
            <div className="bg-white p-8 rounded-2xl shadow-sm animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <div className="p-3 rounded-xl w-fit mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <Truck className="h-8 w-8" style={{ color: "var(--color-secondary)" }} />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Drivers</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-secondary)" }}
                  >
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Go Online</h4>
                    <p className="text-sm text-text-secondary">Start accepting delivery requests</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-secondary)" }}
                  >
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Pick Up & Deliver</h4>
                    <p className="text-sm text-text-secondary">Transport meals safely and quickly</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-secondary)" }}
                  >
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Get Paid</h4>
                    <p className="text-sm text-text-secondary">Earn money with flexible hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose HomeMadeConnect</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="p-4 rounded-full w-fit mx-auto mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <Shield className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Chefs</h3>
              <p className="text-text-secondary">All home chefs are verified for safety and quality</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="p-4 rounded-full w-fit mx-auto mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <Clock className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-text-secondary">Hot and fresh meals delivered in 30-45 minutes</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="p-4 rounded-full w-fit mx-auto mb-4" style={{ backgroundColor: "var(--color-accent)" }}>
                <Globe className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <h3 className="text-xl font-bold mb-2">Global Cuisine</h3>
              <p className="text-text-secondary">Discover authentic dishes from around the world</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular HomeMakers */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Popular HomeMakers</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah's Kitchen", cuisine: "Italian", rating: 4.8, image: "/female-chef.png" },
              { name: "Spice Corner", cuisine: "Indian", rating: 4.9, image: "/indian-chef.jpg" },
              { name: "Maria's Cocina", cuisine: "Mexican", rating: 4.7, image: "/mexican-chef.jpg" },
            ].map((chef, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img src={chef.image || "/placeholder.svg"} alt={chef.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{chef.name}</h3>
                  <p className="text-text-secondary mb-4">{chef.cuisine} Cuisine</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-current" style={{ color: "var(--color-secondary)" }} />
                    <span className="font-semibold">{chef.rating}</span>
                    <span className="text-text-secondary text-sm">(200+ reviews)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">What Our Users Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John Doe",
                role: "Customer",
                text: "The food quality is amazing! It's like eating at my grandmother's house.",
                rating: 5,
              },
              {
                name: "Sarah Chef",
                role: "HomeMaker",
                text: "I've been able to turn my passion for cooking into a profitable business!",
                rating: 5,
              },
              {
                name: "Mike Driver",
                role: "Driver",
                text: "Flexible hours and great earnings. Perfect side hustle!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" style={{ color: "var(--color-secondary)" }} />
                  ))}
                </div>
                <p className="text-text-secondary mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-text-secondary">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of food lovers, home chefs, and drivers on HomeMadeConnect
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleRoleSignup("customer")}
              className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Order Now
            </button>
            <button
              onClick={() => handleRoleSignup("homemaker")}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Start Selling
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-6 w-6" />
                <span className="text-lg font-bold">{t("app.name")}</span>
              </div>
              <p className="text-gray-400 text-sm">{t("app.tagline")}</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">For Customers</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Browse Food
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">For HomeMakers</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Start Selling
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Resources
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2025 HomeMadeConnect. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} initialRole={signupRole} />}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  )
}
