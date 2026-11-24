/**
 * Centralized Mail Configuration and Constants
 * Resolves Code Review rules: Hard Coding, Enums & Constants, Magic Numbers & Strings.
 */

export const EMAIL_ADDRESSES = {
  DEFAULT_SENDER: "contact.us@innoshri.com",
  SUPPORT: "support@innoshri.com",
  CAREERS: "careers@innoshri.com",
  CONTACT: "contact.us@innoshri.com",
} as const;

export type SystemEmailRole = keyof typeof EMAIL_ADDRESSES;

export const MAIL_CONSTANTS = {
  COMPANY_NAME: "InnoShri Pvt. Ltd. | ResilBiz-AI Enterprise Platform",
  COMPANY_ADDRESS: "DS Ikon, 4th Floor, Laxman Nagar, Baner, Pune 411045, Maharashtra, India",
  COMPANY_PHONE: "+91 999999999",
  COMPANY_WEBSITE: "https://innoshri.com",
  EMAIL_SERVICE: "gmail",
  LOGO_FILENAME: "innoshri-logo.png",
  LOGO_CID: "innoshri_logo",
  RESPONSE_WINDOW_HOURS: 24,
  SENDER_NAME_INQUIRY: "InnoShri Support",
  SENDER_NAME_CAREERS: "InnoShri Careers",
  SENDER_NAME_SYSTEM: "InnoShri Inquiry Portal",
} as const;

export interface MailConfig {
  user: string;
  pass: string;
  supportEmail: string;
  careersEmail: string;
  adminNotificationEmail?: string;
  testNotificationEmail?: string;
  isConfigured: boolean;
}

/**
 * Reads and centralizes environment configuration for the mail subsystem.
 */
export function getMailConfig(): MailConfig {
  const user = process.env.EMAIL_USER?.trim() || EMAIL_ADDRESSES.DEFAULT_SENDER;
  const rawPass = process.env.EMAIL_PASS || "";
  const pass = rawPass.replace(/\s+/g, "");

  const supportEmail = process.env.SUPPORT_EMAIL?.trim() || EMAIL_ADDRESSES.SUPPORT;
  const careersEmail = process.env.CAREERS_EMAIL?.trim() || EMAIL_ADDRESSES.CAREERS;
  const adminNotificationEmail = process.env.ADMIN_NOTIFICATION_EMAIL?.trim();
  const testNotificationEmail = process.env.TEST_NOTIFICATION_EMAIL?.trim();

  const isConfigured = Boolean(pass && pass.length > 0);

  return {
    user,
    pass,
    supportEmail,
    careersEmail,
    adminNotificationEmail,
    testNotificationEmail,
    isConfigured,
  };
}

/**
 * Validates configuration before performing mail operations.
 */
export function validateMailConfig(config: MailConfig): { isValid: boolean; warning?: string } {
  if (!config.pass) {
    const warning =
      "EMAIL_PASS environment variable is missing or blank. Transactional email operations will run in fallback simulation mode.";
    return { isValid: false, warning };
  }
  return { isValid: true };
}
