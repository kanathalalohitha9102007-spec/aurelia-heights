
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const app = new Elysia()
  .use(cors({
    origin: "http://localhost:3000",
  }))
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
      return { success: false, message: "Please fill all required fields." };
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      set.status = 503;
      return {
        success: false,
        message: "Email service is not configured yet.",
      };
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
        subject: "New Aurelia Heights Viewing Request",
        text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred Date: ${date}
Message: ${message || "No message"}
        `,
      });

      return {
        success: true,
        message: "Viewing request sent successfully!",
      };
    } catch (error) {
      console.error(error);
      set.status = 500;
      return {
        success: false,
        message: "Unable to send your request. Please try again.",
      };
    }
  })
  .listen(3001);

console.log("Aurelia Heights backend running at http://localhost:3001");
