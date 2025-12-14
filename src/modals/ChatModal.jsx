"use client"

import { useState, useRef, useEffect } from "react"
import { X, Send, Paperclip, Smile } from "lucide-react"

export default function ChatModal({ onClose, recipientName, recipientAvatar }) {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "them",
      text: "Hi! I have a question about my order.",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "me",
      text: "Hello! I'd be happy to help. What would you like to know?",
      time: "10:31 AM",
    },
    {
      id: 3,
      sender: "them",
      text: "Can you make it less spicy?",
      time: "10:32 AM",
    },
    {
      id: 4,
      sender: "me",
      text: "I'll make sure to adjust the spice level for you.",
      time: "10:33 AM",
    },
  ])
  const messagesEndRef = useRef(null)
  const [isTyping, setIsTyping] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: "me",
          text: message,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ])
      setMessage("")

      // Simulate typing indicator
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
      }, 2000)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full h-[600px] flex flex-col animate-scale-in">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={recipientAvatar || "/placeholder.svg?height=40&width=40&query=avatar"}
              alt={recipientName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold">{recipientName}</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-text-secondary">Online</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[70%] ${msg.sender === "me" ? "order-2" : "order-1"}`}>
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    msg.sender === "me"
                      ? "bg-primary text-white rounded-tr-none"
                      : "bg-surface text-text rounded-tl-none"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                <span className="text-xs text-text-muted mt-1 block">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-surface px-4 py-3 rounded-2xl rounded-tl-none">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-text-muted rounded-full animate-bounce"></span>
                  <span
                    className="w-2 h-2 bg-text-muted rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></span>
                  <span
                    className="w-2 h-2 bg-text-muted rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex items-end gap-2">
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Paperclip className="h-5 w-5 text-text-muted" />
            </button>
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Smile className="h-5 w-5 text-text-muted" />
            </button>
            <div className="flex-1">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                rows={1}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!message.trim()}
              className="p-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
