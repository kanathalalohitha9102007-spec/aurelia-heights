
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const app = new Elysia()
  .use(cors({ origin: "http://localhost:3000" }))
  .get("/", () => ({
    message: "Aurelia Heights backend is running!",
  }))
  .post("/api/bookings", async ({ body, set }) => {
    const { name, email, phone, date, message } = body as {
      name: string;
      email: string;
      phone: string;
      date: string;
      message?: string;
    };

    if (!name || !email || !phone || !date) {
      set.status = 400;
      return { success: false, message: "Fill all required fields." };
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      set.status = 503;
      return { success: false, message: "Email is not configured yet." };
    }

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.BOOKING_TO || process.env.SMTP_USER,
        subject: "Aurelia Heights Viewing Request",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nDate: ${date}\nMessage: ${message || "None"}`,
      });

      return { success: true, message: "Viewing request sent!" };
    } catch (error) {
      console.error(error);
      set.status = 500;
      return { success: false, message: "Email sending failed." };
    }
  })
  .listen(3001);

console.log("Backend running at http://localhost:3001");

