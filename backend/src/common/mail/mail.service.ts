import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly enabled: boolean;
  private readonly from?: string;
  private transporter: nodemailer.Transporter | null = null;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = this.configService.get<number>('SMTP_PORT');
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');
    this.from = this.configService.get<string>('SMTP_FROM') ?? 'Dunamis Indica <no-reply@dunamisgrow.com.br>';

    this.enabled = Boolean(host && port && user && pass);

    if (this.enabled) {
      this.transporter = nodemailer.createTransport({
        host,
        port: Number(port),
        secure: Number(port) === 465,
        auth: { user, pass },
      });
    } else {
      this.logger.warn('SMTP not fully configured. Emails are disabled.');
    }
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    if (!this.enabled || !this.transporter) {
      this.logger.debug(`Mail skipped (disabled): ${subject} -> ${to}`);
      return;
    }

    try {
      await this.transporter.sendMail({
        from: this.from,
        to,
        subject,
        text,
        html,
      });
    } catch (err) {
      this.logger.error(`Failed to send mail to ${to}: ${subject}`, err as any);
    }
  }

  buildTemplate(title: string, message: string, footer?: string) {
    return `
      <div style="font-family: Arial, sans-serif; background: #f5f5f5; padding: 24px;">
        <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.06);">
          <div style="background: linear-gradient(90deg, #2ad66f, #22b45e); padding: 16px 20px; color: #0f2a1c; font-weight: bold; font-size: 16px;">
            Dunamis Indica · Jonatas da Dunamis Grow
          </div>
          <div style="padding: 20px;">
            <h2 style="margin: 0 0 12px 0; color: #222;">${title}</h2>
            <p style="margin: 0 0 12px 0; color: #444; line-height: 1.5;">${message}</p>
            ${footer ? `<p style="margin: 0; color: #666; font-size: 12px;">${footer}</p>` : ''}
          </div>
        </div>
      </div>
    `;
  }
}
