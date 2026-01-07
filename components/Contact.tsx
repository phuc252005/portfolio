
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [emailCopied, setEmailCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const targetEmail = "26a4042128@hvnh.edu.vn";

  // EmailJS configuration - bạn cần thay đổi các giá trị này
  // Lấy từ https://dashboard.emailjs.com/admin
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

  const handleEmailClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    // Try to copy email to clipboard
    try {
      await navigator.clipboard.writeText(targetEmail);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
    
    // Also try to open mailto: link
    window.location.href = `mailto:${targetEmail}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Kiểm tra xem EmailJS đã được cấu hình chưa
    const isEmailJSConfigured = 
      EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
      EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

    if (isEmailJSConfigured) {
      // Gửi email qua EmailJS
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_email: targetEmail,
            reply_to: formData.email,
          },
          EMAILJS_PUBLIC_KEY
        );

        setSubmitStatus('success');
        setFormSubmitted(true);
        // Reset form
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => {
          setFormSubmitted(false);
          setSubmitStatus('idle');
        }, 5000);
      } catch (error: any) {
        console.error('EmailJS Error:', error);
        setSubmitStatus('error');
        setErrorMessage(error.text || 'Có lỗi xảy ra khi gửi email. Vui lòng thử lại.');
        
        // Fallback: copy to clipboard and try mailto
        fallbackToMailto();
      }
    } else {
      // Fallback: sử dụng mailto: và clipboard
      fallbackToMailto();
    }
    
    setIsSending(false);
  };

  const fallbackToMailto = async () => {
    const subject = `Portfolio Inquiry from ${formData.name}`;
    const emailContent = `To: ${targetEmail}\nSubject: ${subject}\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    
    // Copy to clipboard
    try {
      await navigator.clipboard.writeText(emailContent);
      setFormSubmitted(true);
      setSubmitStatus('success');
      setTimeout(() => {
        setFormSubmitted(false);
        setSubmitStatus('idle');
      }, 5000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
    
    // Try to open mailto: link
    window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
  };

  return (
    <div className="px-6 md:px-12 py-24 md:py-48 max-w-screen-xl mx-auto border-t border-white/5 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Info */}
        <div className="lg:col-span-5 space-y-12 relative z-20">
          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8]">
              Contact <br /> Form
            </h2>
            <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed max-w-sm">
              Please contact me directly at <a 
                href={`mailto:${targetEmail}`} 
                onClick={handleEmailClick}
                className="text-white underline decoration-white/20 hover:decoration-white transition-all underline-offset-4 font-bold cursor-pointer pointer-events-auto relative z-30"
              >
                {targetEmail}
              </a> or drop your info here.
              {emailCopied && (
                <span className="block mt-2 text-green-400 text-sm font-medium animate-pulse">
                  ✓ Email đã được copy vào clipboard!
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 relative z-20">
          <form onSubmit={handleSubmit} className="space-y-10 pointer-events-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="mono text-[9px] uppercase tracking-[0.4em] opacity-30 font-bold">Full name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  className="w-full bg-white/[0.05] border border-white/10 p-5 rounded-md focus:outline-none focus:border-white/40 transition-colors text-sm placeholder:text-white/20"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="mono text-[9px] uppercase tracking-[0.4em] opacity-30 font-bold">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="you@example.com"
                  className="w-full bg-white/[0.05] border border-white/10 p-5 rounded-md focus:outline-none focus:border-white/40 transition-colors text-sm placeholder:text-white/20"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="mono text-[9px] uppercase tracking-[0.4em] opacity-30 font-bold">Your Message</label>
              <textarea 
                required
                rows={5}
                placeholder="Tell me about about your project,"
                className="w-full bg-white/[0.05] border border-white/10 p-5 rounded-md focus:outline-none focus:border-white/40 transition-colors text-sm resize-none placeholder:text-white/20"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <p className="text-sm opacity-60 font-medium tracking-tight">
              I'll never share your data with anyone else. Pinky promise!
            </p>

            <button 
              type="submit"
              disabled={isSending}
              className="w-full bg-[#111] border border-white/10 text-white py-6 rounded-md font-bold text-base uppercase flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang gửi...
                </>
              ) : (
                <>
              Send Message
              <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
                </>
              )}
            </button>
            
            {submitStatus === 'success' && formSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-4 bg-green-500/20 border border-green-500/30 rounded-md"
              >
                <p className="text-green-400 text-sm font-medium">
                  ✓ Email đã được gửi thành công! 
                  <br />
                  <span className="text-green-300/80 text-xs mt-1 block">
                    Tôi sẽ phản hồi sớm nhất có thể.
                  </span>
                </p>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-md"
              >
                <p className="text-red-400 text-sm font-medium">
                  ✗ {errorMessage || 'Có lỗi xảy ra khi gửi email. Vui lòng thử lại hoặc liên hệ trực tiếp qua email.'}
                </p>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
