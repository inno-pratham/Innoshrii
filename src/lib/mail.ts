import nodemailer from "nodemailer";
import path from "path";
import {
  EMAIL_ADDRESSES,
  MAIL_CONSTANTS,
  getMailConfig,
  validateMailConfig,
} from "@/config/mail.config";

function getTransporter() {
  const config = getMailConfig();
  const validation = validateMailConfig(config);

  if (!validation.isValid && validation.warning) {
    console.warn(`[MailSubsystem] ${validation.warning}`);
  }

  return nodemailer.createTransport({
    service: MAIL_CONSTANTS.EMAIL_SERVICE,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

function getLogoAttachment() {
  return [
    {
      filename: MAIL_CONSTANTS.LOGO_FILENAME,
      path: path.join(process.cwd(), "public", "assets", "innoshri-logo-email.png"),
      cid: MAIL_CONSTANTS.LOGO_CID,
    },
  ];
}

const COMPANY_FOOTER = `
  <div style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <div style="font-weight: 700; color: #0f172a; font-size: 13px; margin-bottom: 4px; letter-spacing: 0.3px;">${MAIL_CONSTANTS.COMPANY_NAME}</div>
    <div>${MAIL_CONSTANTS.COMPANY_ADDRESS}</div>
    <div style="margin-top: 4px;">Phone: ${MAIL_CONSTANTS.COMPANY_PHONE} &bull; Email: <a href="mailto:${EMAIL_ADDRESSES.CONTACT}" style="color: #0066ff; text-decoration: none;">${EMAIL_ADDRESSES.CONTACT}</a> &bull; Website: <a href="${MAIL_CONSTANTS.COMPANY_WEBSITE}" style="color: #0066ff; text-decoration: none;">innoshri.com</a></div>
    <div style="margin-top: 10px; font-size: 11px; color: #94a3b8;">This is an automated system notification dispatched by InnoShri enterprise infrastructure services. Please do not reply directly to this automated email. All rights reserved &copy; 2023&ndash;2026.</div>
  </div>
`;

export async function sendContactEmails(data: {
  fullName: string;
  email: string;
  phone: string;
  sector?: string;
  engagement?: string;
  overview: string;
}) {
  const config = getMailConfig();
  const transporter = getTransporter();

  // Route strictly to the centralized support mailbox
  const teamRecipients = [config.supportEmail];

  const attachments = getLogoAttachment();

  // 1. Team Notification Email (Sharp enterprise card, no rounding)
  const adminMailHtml = `
    <div style="background-color: #f1f5f9; padding: 32px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; border-top: 4px solid #0066ff; padding: 32px; border-radius: 0px;">
        
        <!-- Header Banner with InnoShri Logo -->
        <div style="background-color: #031723; padding: 18px 24px; margin: -32px -32px 28px -32px; border-radius: 0px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <img src="cid:${MAIL_CONSTANTS.LOGO_CID}" alt="InnoShri Logo" height="34" style="height: 34px; display: block; border: 0;" />
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <span style="font-size: 11px; font-weight: 700; color: #61aaff; text-transform: uppercase; letter-spacing: 1px; border: 1px solid rgba(97,170,255,0.3); padding: 4px 8px; background-color: rgba(97,170,255,0.08);">
                  Enterprise Inquiry
                </span>
              </td>
            </tr>
          </table>
        </div>

        <h2 style="font-size: 19px; font-weight: 700; color: #0f172a; margin: 0 0 8px 0; letter-spacing: -0.2px;">
          New Client Consultation Inquiry
        </h2>
        <p style="font-size: 14px; color: #475569; margin: 0 0 24px 0; line-height: 1.5;">
          A new commercial inquiry was submitted via the InnoShri website contact portal.
        </p>

        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
          <tbody>
            <tr style="border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569; width: 35%;">Client Full Name</td>
              <td style="padding: 10px 14px; color: #0f172a; font-weight: 700;">${data.fullName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Corporate Email</td>
              <td style="padding: 10px 14px; color: #0066ff; font-weight: 600;">
                <a href="mailto:${data.email}" style="color: #0066ff; text-decoration: none;">${data.email}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Phone Number</td>
              <td style="padding: 10px 14px; color: #0f172a;">${data.phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Infrastructure Sector</td>
              <td style="padding: 10px 14px; color: #0f172a; font-weight: 600;">${data.sector || "Enterprise Facility"}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Engagement Scope</td>
              <td style="padding: 10px 14px; color: #0f172a;">${data.engagement || "Technical Consultation"}</td>
            </tr>
          </tbody>
        </table>

        <div style="margin-top: 16px;">
          <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">Facility Problem &amp; Scope Overview:</div>
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #0066ff; padding: 16px; font-size: 13px; color: #334155; line-height: 1.6; border-radius: 0px;">
            ${data.overview}
          </div>
        </div>

        ${COMPANY_FOOTER}
      </div>
    </div>
  `;

  // 2. Client Confirmation / Thank You Email
  const clientMailHtml = `
    <div style="background-color: #f1f5f9; padding: 32px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; border-top: 4px solid #0066ff; padding: 32px; border-radius: 0px;">
        
        <!-- Header Banner with InnoShri Logo -->
        <div style="background-color: #031723; padding: 18px 24px; margin: -32px -32px 28px -32px; border-radius: 0px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <img src="cid:${MAIL_CONSTANTS.LOGO_CID}" alt="InnoShri Logo" height="34" style="height: 34px; display: block; border: 0;" />
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <span style="font-size: 11px; font-weight: 700; color: #61aaff; text-transform: uppercase; letter-spacing: 1px;">
                  Inquiry Acknowledged
                </span>
              </td>
            </tr>
          </table>
        </div>

        <h2 style="font-size: 19px; color: #0f172a; margin: 0 0 16px 0; font-weight: 700;">
          Thank You for Contacting InnoShri
        </h2>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 14px;">
          Dear <strong>${data.fullName}</strong>,
        </p>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 20px;">
          We have received your facility inquiry regarding our <strong>ResilBiz-AI</strong> enterprise platform. Our Pune solutions engineering team is currently analyzing your infrastructure specifications.
        </p>

        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #0066ff; padding: 16px 18px; margin: 24px 0; border-radius: 0px;">
          <div style="font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Your Inquiry Summary</div>
          <div style="font-size: 13px; color: #475569; margin-bottom: 4px;"><strong>Target Infrastructure:</strong> ${data.sector || "Enterprise Facility"}</div>
          <div style="font-size: 13px; color: #475569; margin-bottom: 4px;"><strong>Desired Engagement:</strong> ${data.engagement || "Technical Evaluation"}</div>
          <div style="font-size: 13px; color: #475569;"><strong>Response Window:</strong> Within ${MAIL_CONSTANTS.RESPONSE_WINDOW_HOURS} business hours</div>
        </div>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 16px;">
          If you have urgent operational requirements or wish to schedule an immediate technical demonstration with our lead architects, please email us directly at <a href="mailto:${config.supportEmail}" style="color: #0066ff; font-weight: 600; text-decoration: none;">${config.supportEmail}</a>.
        </p>

        <!-- Automated System Notice for Receiver -->
        <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 12px 16px; margin: 20px 0; font-size: 12px; color: #64748b; line-height: 1.5; border-radius: 0px;">
          <strong>Please Note:</strong> This is an automated system notification. Please do not reply directly to this email. For any inquiries or questions, reach out to <a href="mailto:${config.supportEmail}" style="color: #0066ff; text-decoration: none; font-weight: 600;">${config.supportEmail}</a>.
        </div>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-top: 26px;">
          Warm regards,<br />
          <strong>Enterprise Infrastructure Solutions Group</strong><br />
          <span style="color: #64748b; font-size: 13px;">${MAIL_CONSTANTS.COMPANY_NAME} &bull; Pune, India</span>
        </p>

        ${COMPANY_FOOTER}
      </div>
    </div>
  `;

  // Dispatch both emails in parallel with attachments
  await Promise.all([
    // 1. Team Notification (Delivered to support@innoshri.com, reply goes to client)
    transporter.sendMail({
      from: `"${MAIL_CONSTANTS.SENDER_NAME_SYSTEM}" <${config.supportEmail}>`,
      replyTo: data.email,
      to: teamRecipients,
      subject: `[New Inquiry] ${data.fullName} - ${data.sector || "Enterprise Facility"}`,
      html: adminMailHtml,
      attachments,
    }),
    // 2. Client Confirmation Receipt (Delivered to whoever added their email in the form)
    transporter.sendMail({
      from: `"${MAIL_CONSTANTS.SENDER_NAME_INQUIRY}" <${config.supportEmail}>`,
      replyTo: config.supportEmail,
      to: data.email,
      subject: "Thank You for Contacting InnoShri | ResilBiz-AI Inquiry Received",
      html: clientMailHtml,
      attachments,
    }),
  ]);
}

export async function sendCareerApplicationEmails(data: {
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  linkedin?: string;
  portfolio?: string;
  resumeFileName?: string;
  resumeData?: string;
  whyFit?: string;
}) {
  const config = getMailConfig();
  const transporter = getTransporter();

  // Route strictly to the centralized careers mailbox
  const teamRecipients = [config.careersEmail];

  const teamAttachments: any[] = [...getLogoAttachment()];

  // Attach resume file if uploaded
  if (data.resumeData && data.resumeFileName) {
    const base64Content = data.resumeData.includes("base64,")
      ? data.resumeData.split("base64,")[1]
      : data.resumeData;
    teamAttachments.push({
      filename: data.resumeFileName,
      content: Buffer.from(base64Content, "base64"),
      contentType: "application/pdf",
    });
  }

  const clientAttachments = getLogoAttachment();

  // 1. Team Notification Email
  const adminMailHtml = `
    <div style="background-color: #f1f5f9; padding: 32px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; border-top: 4px solid #0066ff; padding: 32px; border-radius: 0px;">
        
        <!-- Header Banner with InnoShri Logo -->
        <div style="background-color: #031723; padding: 18px 24px; margin: -32px -32px 28px -32px; border-radius: 0px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <img src="cid:${MAIL_CONSTANTS.LOGO_CID}" alt="InnoShri Logo" height="34" style="height: 34px; display: block; border: 0;" />
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <span style="font-size: 11px; font-weight: 700; color: #61aaff; text-transform: uppercase; letter-spacing: 1px; border: 1px solid rgba(97,170,255,0.3); padding: 4px 8px; background-color: rgba(97,170,255,0.08);">
                  Candidate Application
                </span>
              </td>
            </tr>
          </table>
        </div>

        <h2 style="font-size: 19px; font-weight: 700; color: #0f172a; margin: 0 0 8px 0; letter-spacing: -0.2px;">
          New Application: ${data.jobTitle}
        </h2>
        <p style="font-size: 14px; color: #475569; margin: 0 0 24px 0; line-height: 1.5;">
          A candidate submitted their profile for <strong>${data.jobTitle}</strong>.
        </p>

        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
          <tbody>
            <tr style="border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569; width: 35%;">Applicant Name</td>
              <td style="padding: 10px 14px; color: #0f172a; font-weight: 700;">${data.fullName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Target Role</td>
              <td style="padding: 10px 14px; color: #0066ff; font-weight: 700;">${data.jobTitle}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Email Address</td>
              <td style="padding: 10px 14px;">
                <a href="mailto:${data.email}" style="color: #0066ff; text-decoration: none; font-weight: 600;">${data.email}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Phone Number</td>
              <td style="padding: 10px 14px; color: #0f172a;">${data.phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">
              <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Resume File</td>
              <td style="padding: 10px 14px; color: #0f172a; font-weight: 600;">${data.resumeFileName || "PDF Attached"}</td>
            </tr>
            ${
              data.linkedin
                ? `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 10px 14px; font-weight: 600; color: #475569;">LinkedIn</td><td style="padding: 10px 14px;"><a href="${data.linkedin}" style="color: #0066ff; text-decoration: none;">${data.linkedin}</a></td></tr>`
                : ""
            }
          </tbody>
        </table>

        ${
          data.whyFit
            ? `<div style="margin-top: 16px;">
                 <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">Why Fit For Role:</div>
                 <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #0066ff; padding: 14px; font-size: 13px; color: #334155; line-height: 1.6; border-radius: 0px;">
                   ${data.whyFit}
                 </div>
               </div>`
            : ""
        }

        ${COMPANY_FOOTER}
      </div>
    </div>
  `;

  // 2. Candidate Confirmation Email
  const candidateMailHtml = `
    <div style="background-color: #f1f5f9; padding: 32px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; border-top: 4px solid #0066ff; padding: 32px; border-radius: 0px;">
        
        <!-- Header Banner with InnoShri Logo -->
        <div style="background-color: #031723; padding: 18px 24px; margin: -32px -32px 28px -32px; border-radius: 0px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <img src="cid:${MAIL_CONSTANTS.LOGO_CID}" alt="InnoShri Logo" height="34" style="height: 34px; display: block; border: 0;" />
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <span style="font-size: 11px; font-weight: 700; color: #61aaff; text-transform: uppercase; letter-spacing: 1px;">
                  Careers &bull; InnoShri
                </span>
              </td>
            </tr>
          </table>
        </div>

        <h2 style="font-size: 19px; color: #0f172a; margin: 0 0 16px 0; font-weight: 700;">
          Application Received: ${data.jobTitle}
        </h2>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 14px;">
          Dear <strong>${data.fullName}</strong>,
        </p>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 20px;">
          Thank you for applying for the <strong>${data.jobTitle}</strong> position at InnoShri. We are engineering the next era of industrial AI and infrastructure intelligence, and we are glad to receive your profile.
        </p>

        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #0066ff; padding: 16px 18px; margin: 24px 0; border-radius: 0px;">
          <div style="font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Application Overview</div>
          <div style="font-size: 13px; color: #475569; margin-bottom: 4px;"><strong>Position:</strong> ${data.jobTitle}</div>
          <div style="font-size: 13px; color: #475569; margin-bottom: 4px;"><strong>Location:</strong> Pune, India (DS Ikon, Baner)</div>
          <div style="font-size: 13px; color: #475569;"><strong>Status:</strong> Successfully Submitted &bull; Under Technical Evaluation</div>
        </div>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-bottom: 16px;">
          Our engineering leadership directly evaluates candidate profiles. If your background matches our mission requirements, our team will contact you to schedule an introductory technical discussion.
        </p>

        <!-- Automated System Notice for Candidate -->
        <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 12px 16px; margin: 20px 0; font-size: 12px; color: #64748b; line-height: 1.5; border-radius: 0px;">
          <strong>Please Note:</strong> This is an automated system notification. Please do not reply directly to this email. For any questions regarding your application status, reach out to <a href="mailto:${config.careersEmail}" style="color: #0066ff; text-decoration: none; font-weight: 600;">${config.careersEmail}</a>.
        </div>

        <p style="font-size: 14px; color: #334155; line-height: 1.6; margin-top: 26px;">
          Best regards,<br />
          <strong>Talent &amp; Engineering Hiring Board</strong><br />
          <span style="color: #64748b; font-size: 13px;">${MAIL_CONSTANTS.COMPANY_NAME} &bull; Pune, India</span>
        </p>

        ${COMPANY_FOOTER}
      </div>
    </div>
  `;

  await Promise.all([
    // 1. Hiring Team Notification (Delivered to careers@innoshri.com, reply goes to candidate)
    transporter.sendMail({
      from: `"${MAIL_CONSTANTS.SENDER_NAME_CAREERS}" <${config.careersEmail}>`,
      replyTo: data.email,
      to: teamRecipients,
      subject: `[New Candidate] ${data.fullName} - ${data.jobTitle}`,
      html: adminMailHtml,
      attachments: teamAttachments,
    }),
    // 2. Candidate Confirmation Receipt (Delivered to whoever added their email in the form)
    transporter.sendMail({
      from: `"${MAIL_CONSTANTS.SENDER_NAME_CAREERS}" <${config.careersEmail}>`,
      replyTo: config.careersEmail,
      to: data.email,
      subject: `Application Confirmation: ${data.jobTitle} at InnoShri`,
      html: candidateMailHtml,
      attachments: clientAttachments,
    }),
  ]);
}
