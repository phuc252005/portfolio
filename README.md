<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1OLTyiXSlc-4_Ui-3i5CgBVSJApzNwDTJ

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env` or `.env.local` to your Gemini API key
3. (Optional) Configure EmailJS for contact form:
   - Đăng ký tài khoản miễn phí tại: https://www.emailjs.com/
   - Tạo Service và Template tại: https://dashboard.emailjs.com/admin
   - Thêm vào `.env` hoặc `.env.local`:
     ```
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     ```
   - Nếu không cấu hình EmailJS, form sẽ fallback về mailto: và copy to clipboard
4. Run the app:
   `npm run dev`
