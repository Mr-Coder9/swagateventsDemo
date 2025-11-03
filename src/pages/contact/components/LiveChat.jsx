import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState('');
  const [chatStage, setChatStage] = useState('greeting'); // greeting, name, chatting
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages?.length === 0) {
      // Initial greeting
      setTimeout(() => {
        addBotMessage("Hello! Welcome to Swagat Events 3D. I'm here to help you with your event planning needs. May I know your name?");
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      sender: 'bot',
      timestamp: new Date()
    }]);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    }]);
  };

  const simulateTyping = (callback, delay = 1500) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const quickReplies = [
    { text: "Wedding Planning", action: "wedding" },
    { text: "Event Pricing", action: "pricing" },
    { text: "Book Consultation", action: "consultation" },
    { text: "View Portfolio", action: "portfolio" }
  ];

  const handleQuickReply = (action) => {
    const responses = {
      wedding: "Perfect! We specialize in creating magical wedding experiences. Our packages start from ₹50,000 and include 3D visualization, decoration, catering coordination, and photography. Would you like to schedule a free consultation to discuss your dream wedding?",
      pricing: "Our event planning services are customized based on your requirements:\n\n• Basic Package: ₹50,000 - ₹1,00,000\n• Premium Package: ₹1,00,000 - ₹3,00,000\n• Luxury Package: ₹3,00,000+\n\nEach package includes 3D visualization, planning coordination, and vendor management. Shall I connect you with our consultant for detailed pricing?",
      consultation: "Excellent! I'd love to schedule your free consultation. Our experts are available:\n\n• WhatsApp: Immediate response\n• Phone: +91 98765 43210\n• Studio Visit: By appointment\n\nWhich option works best for you?",
      portfolio: "You can view our stunning portfolio at our website's gallery section. We've successfully planned 500+ events including weddings, corporate events, and cultural celebrations. Would you like me to share some specific examples via WhatsApp?"
    };

    addUserMessage(quickReplies?.find(reply => reply?.action === action)?.text || '');
    
    simulateTyping(() => {
      addBotMessage(responses?.[action]);
    });
  };

  const handleSendMessage = () => {
    if (!inputMessage?.trim()) return;

    addUserMessage(inputMessage);
    const userInput = inputMessage?.toLowerCase();
    setInputMessage('');

    if (chatStage === 'greeting') {
      setUserName(inputMessage);
      setChatStage('name');
      
      simulateTyping(() => {
        addBotMessage(`Nice to meet you, ${inputMessage}! I'm here to help you plan your perfect event. What type of celebration are you planning?`);
        setChatStage('chatting');
      });
      return;
    }

    // AI-powered responses based on keywords
    let response = "Thank you for your message! For detailed assistance with your specific requirements, I'd recommend connecting with our expert consultants who can provide personalized guidance. Would you like me to connect you via WhatsApp or schedule a call?";

    if (userInput?.includes('wedding') || userInput?.includes('marriage')) {
      response = `Wonderful, ${userName}! Weddings are our specialty. We create cinematic experiences with 3D visualization, traditional ceremonies, and modern luxury. Our wedding packages include venue decoration, catering coordination, photography, and cultural ceremony planning. Shall I connect you with our wedding specialist?`;
    } else if (userInput?.includes('price') || userInput?.includes('cost') || userInput?.includes('budget')) {
      response = `${userName}, our pricing is customized based on your specific needs. We offer transparent pricing with packages starting from ₹50,000. For accurate quotes, our consultants will need to understand your requirements. Would you like a free consultation call?`;
    } else if (userInput?.includes('date') || userInput?.includes('when')) {
      response = `${userName}, we can help you choose the perfect date! Our consultants consider astrological preferences, venue availability, and seasonal factors. We're currently booking events 3-12 months in advance. What's your preferred timeframe?`;
    } else if (userInput?.includes('venue') || userInput?.includes('location')) {
      response = `Great question, ${userName}! We work with premium venues across Odisha and can also transform any location into your dream venue. Our 3D visualization helps you see exactly how your chosen space will look. Would you like to see some venue options?`;
    }

    simulateTyping(() => {
      addBotMessage(response);
    });
  };

  const handleWhatsAppTransfer = () => {
    const chatHistory = messages?.map(msg => 
      `${msg?.sender === 'user' ? userName || 'User' : 'Assistant'}: ${msg?.text}`
    )?.join('\n');
    
    const message = encodeURIComponent(`Hi! I was chatting with your AI assistant and would like to continue with a human consultant.\n\nChat Summary:\n${chatHistory}\n\nPlease help me with my event planning needs.`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 left-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          variant="default"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-neon text-white hover:bg-neon/90 shadow-lg relative"
        >
          <Icon name={isOpen ? "X" : "MessageSquare"} size={24} />
          {!isOpen && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full animate-pulse-golden"></div>
          )}
        </Button>
      </motion.div>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 left-6 w-80 h-96 bg-card glassmorphic rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden golden-border"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-neon to-neon/80 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Icon name="Bot" size={16} />
                  </div>
                  <div>
                    <h3 className="font-headline font-semibold text-sm">Swagat AI Assistant</h3>
                    <p className="text-xs opacity-90">Online • Instant replies</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages?.map((message) => (
                <div
                  key={message?.id}
                  className={`flex ${message?.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message?.sender === 'user' ?'bg-accent text-black' :'bg-muted text-foreground'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message?.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message?.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {chatStage === 'chatting' && messages?.length > 2 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-2">
                  {quickReplies?.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply?.action)}
                      className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full hover:bg-accent/30 transition-colors"
                    >
                      {reply?.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t golden-border">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder={chatStage === 'greeting' ? "Enter your name..." : "Type your message..."}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e?.target?.value)}
                  onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                  className="flex-1 text-sm"
                />
                <Button
                  variant="default"
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!inputMessage?.trim()}
                  className="bg-accent text-black hover:bg-accent/90 flex-shrink-0"
                >
                  <Icon name="Send" size={16} />
                </Button>
              </div>
              
              <button
                onClick={handleWhatsAppTransfer}
                className="w-full mt-2 text-xs text-accent hover:text-accent/80 transition-colors flex items-center justify-center gap-1"
              >
                <Icon name="MessageCircle" size={12} />
                Continue on WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChat;
