import { ApiResponse } from "@/types/ApiResponse";
import VerificationEmail from "../../emails/VerificationEmail";
import nodemailer from 'nodemailer';
import { render } from "@react-email/render";
import React from "react";

const transporter = nodemailer.createTransport({
    // host: 'smtp.forwardemail.net',
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.NODEMAILER_PASSWORD,
    },
  });
  
  export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
  ): Promise<ApiResponse> {
    try {
      const emailHtml = await render(React.createElement(VerificationEmail, { username, otp: verifyCode }));

      await transporter.sendMail({
        // put your email address
        from: "xyz@gmail.com",
        to: email,
        subject: "Mystery Message Verification Code",
        html: emailHtml
      });

      return { success: true, message: 'Verification email sent successfully.' };
    } catch (emailError) {
      console.error('Error sending verification email:', emailError);
      return { success: false, message: 'Failed to send verification email.' };
    }
  }