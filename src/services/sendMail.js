// const nodemailer = require('nodemailer');
// const dotenv = require('dotenv');
// dotenv.config();

// const transporter = nodemailer.createTransport({
//     secure: true,
//     host: 'smtp.gmail.com',
//     port: 465,
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//     }
// });

// async function sendMail(to, sub, msg){
//     await transporter.sendMail({
//         from: process.env.EMAIL_USER,
//         to: to,
//         subject: sub,
//         html: msg
//     });
// }

// module.exports = sendMail;


// const sendMail = async (to, subject, html) => {
//     try {
//         const response = await fetch("https://api.resend.com/emails", {
//             method: "POST",
//             headers: {
//                 "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 from: "StayEase <noreply@yourdomain.com>",
//                 to: [to],
//                 subject: subject,
//                 html: html
//             })
//         });

//         const data = await response.json();

//         if (!response.ok) {
//             throw new Error(JSON.stringify(data));
//         }

//         return data;

//     } catch (error) {
//         console.error("Email sending failed:", error);
//         throw error;
//     }
// };

// module.exports = sendMail;



const sendMail = async (to, subject, html) => {
    try {
        const response = await fetch(
            "https://api.brevo.com/v3/smtp/email",
            {
                method: "POST",
                headers: {
                    "api-key": process.env.BREVO_API_KEY,
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    sender: {
                        name: "StayEase",
                        email: process.env.BREVO_SENDER_EMAIL
                    },
                    to: [{ email: to }],
                    subject,
                    htmlContent: html
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        // console.log("Email sent:", data.messageId);
        return data;

    } catch (error) {
        console.error("Email sending failed:", error.message);
        throw error;
    }
};

module.exports = sendMail;
