"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = { name: "", email: "", message: "" };

function validate(form: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "请输入姓名";
  if (!form.email.trim()) {
    errors.email = "请输入邮箱";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "请输入有效的邮箱地址";
  }
  if (!form.message.trim()) errors.message = "请输入留言内容";
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 1000);
  };

  // Reset form to send another message
  const resetForm = () => {
    setSubmitted(false);
    setErrors({});
  };

  return (
    <div className="page-wrapper pt-[calc(70px+3rem)] pb-24">
      <div className="page-container">
        <h2 className="section-title">联系我</h2>

        <div className="grid grid-cols-2 gap-24">
          {/* Contact Form */}
          <div className="bg-[var(--color-bg-secondary)] p-8 border border-[var(--color-border)] rounded-sm">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="text-5xl text-[var(--color-accent)] mb-6">
                  ✓
                </div>
                <h3 className="font-[var(--font-heading)] text-2xl font-normal mb-4">
                  感谢你的留言！
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-8">
                  我会尽快回复你的消息，请留意你的邮箱。
                </p>
                {/* Fixed: added way to send another message */}
                <button onClick={resetForm} className="btn-primary">
                  发送新消息
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-[var(--font-heading)] text-4xl font-normal mb-8">
                  发送消息
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label
                      htmlFor="name"
                      className="block text-base font-medium text-[var(--color-text-secondary)] mb-2 tracking-wide uppercase"
                    >
                      姓名
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-[14px] bg-[var(--color-surface)] border rounded-sm text-[var(--color-text-primary)] text-base transition-colors duration-200 focus:border-[var(--color-accent)] outline-none ${
                        errors.name
                          ? "border-red-500"
                          : "border-[var(--color-border)]"
                      }`}
                      placeholder="你的名字"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="email"
                      className="block text-base font-medium text-[var(--color-text-secondary)] mb-2 tracking-wide uppercase"
                    >
                      邮箱
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-[14px] bg-[var(--color-surface)] border rounded-sm text-[var(--color-text-primary)] text-base transition-colors duration-200 focus:border-[var(--color-accent)] outline-none ${
                        errors.email
                          ? "border-red-500"
                          : "border-[var(--color-border)]"
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-base font-medium text-[var(--color-text-secondary)] mb-2 tracking-wide uppercase"
                    >
                      留言
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-[14px] bg-[var(--color-surface)] border rounded-sm text-[var(--color-text-primary)] text-base transition-colors duration-200 focus:border-[var(--color-accent)] outline-none resize-vertical min-h-[150px] ${
                        errors.message
                          ? "border-red-500"
                          : "border-[var(--color-border)]"
                      }`}
                      placeholder="想对我说什么..."
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-10 py-[14px] bg-[var(--color-accent)] text-[var(--color-bg)] text-base font-medium tracking-widest uppercase border-none rounded-sm cursor-pointer transition-colors duration-300 hover:bg-[var(--color-accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? "发送中..." : "发送消息"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <h2 className="font-[var(--font-heading)] text-4xl font-normal mb-4">
              联系方式
            </h2>

            <div className="flex items-start gap-6 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-sm">
              <span className="text-2xl text-[var(--color-accent)] shrink-0 w-8 text-center">
                ✉
              </span>
              <div>
                <h4 className="text-base font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                  邮箱
                </h4>
                <p className="text-lg">hello@lumina.photo</p>
              </div>
            </div>

            <div className="flex items-start gap-6 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-sm">
              <span className="text-2xl text-[var(--color-accent)] shrink-0 w-8 text-center">
                📍
              </span>
              <div>
                <h4 className="text-base font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                  所在地
                </h4>
                <p className="text-lg">中国 · 上海</p>
              </div>
            </div>

            <div className="flex items-start gap-6 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-sm">
              <span className="text-2xl text-[var(--color-accent)] shrink-0 w-8 text-center">
                📱
              </span>
              <div>
                <h4 className="text-base font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                  电话
                </h4>
                <p className="text-lg">+86 138-0000-0000</p>
              </div>
            </div>

            <div>
              <h4 className="font-[var(--font-heading)] text-xl font-normal mb-4 text-[var(--color-text-secondary)]">
                社交媒体
              </h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex items-center justify-center w-14 h-14 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] transition-all duration-300 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Weibo"
                  className="flex items-center justify-center w-14 h-14 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] transition-all duration-300 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM12.525 1c.181.148.281.406.227.629l-.238.898c6.693 1.416 11.614 6.34 12.443 12.476l.857-.252c.206-.061.44.035.567.218.126.184.094.434-.072.582l-.305.26c-.72 3.237-3.58 5.65-7.025 6.088C13.08 23.14 7.08 24 2.928 20.904c-3.313-2.49-3.444-6.028-.598-9.042 1.247-1.595 3.27-3.132 5.132-4.045.037-.21.091-.435.167-.677.004-.01.008-.021.012-.031.39-1.09.988-1.898 1.723-2.295.727-.399 1.592-.454 2.444-.069.849.385 1.492 1.103 1.85 2.028.034.084.064.163.09.237.246-.087.502-.156.766-.207a.282.282 0 0 1 .274.075c.07.072.09.182.053.275-.162.428-.29.884-.382 1.367a.218.218 0 0 0 .269.253c4.423-1.059 7.18-3.018 7.18-5.158 0-2.432-3.942-4.434-8.676-4.556a.28.28 0 0 1-.217-.128.285.285 0 0 1-.032-.248l.168-.464a.286.286 0 0 1 .27-.188c.105 0 .203.038.277.107zM7.593 13.225c-1.141.449-1.798 1.535-1.469 2.425.33.89 1.471 1.25 2.612.8 1.142-.449 1.799-1.535 1.469-2.425-.33-.89-1.47-1.25-2.612-.8z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Xiaohongshu"
                  className="flex items-center justify-center w-14 h-14 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] transition-all duration-300 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </a>
              </div>
            </div>

            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mt-4">
              如果你有拍摄需求或合作意向，欢迎通过以上方式联系我。
              我会在 24 小时内回复你的消息。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
