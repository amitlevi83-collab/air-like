.page-shell {
  min-height: 100vh;
  background-color: #ffffff;
  color: #182026;
  display: flex;
  flex-direction: column;
  direction: rtl;
}

.container-box {
  max-width: 1152px;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
}

/* Header */
.site-header {
  background-color: #182026;
  color: #ffffff;
  border-bottom: 1px solid rgba(15, 76, 92, 0.4);
  position: sticky;
  top: 0;
  z-index: 30;
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
}

.header-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: #e05a1e;
  margin: 0 0 2px 0;
}

.header-title {
  font-size: 22px;
  font-weight: 800;
  margin: 0;
}

.header-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  font-size: 14px;
  font-weight: 500;
}

.header-nav a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
}

.header-nav a:hover {
  color: #e05a1e;
}

.phone-cta {
  background-color: #e05a1e;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 8px;
  text-decoration: none;
  display: inline-block;
}

.phone-cta:hover {
  background-color: #c84d16;
}

/* Hero */
.hero-section {
  background-color: #0f4c5c;
  color: #ffffff;
  padding: 56px 16px;
}

.hero-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  align-items: center;
}

.hero-main {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.hero-badge {
  display: inline-block;
  width: fit-content;
  background-color: #182026;
  color: #e05a1e;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
}

.hero-heading {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
  margin: 0;
}

.hero-text {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.65;
  margin: 0;
  max-width: 640px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 4px;
}

.btn-primary {
  background-color: #e05a1e;
  color: #ffffff;
  font-weight: 700;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  display: inline-block;
}

.btn-primary:hover {
  background-color: #c84d16;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background-color: #182026;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 14px;
  display: inline-block;
}

.btn-secondary:hover {
  opacity: 0.92;
}

.hero-card {
  background-color: #182026;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hero-card h3 {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
}

.hero-card p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.hero-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.hero-meta-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.meta-label {
  color: rgba(255, 255, 255, 0.7);
}

.meta-phone {
  font-weight: 700;
  color: #e05a1e;
  text-decoration: none;
}

.meta-link {
  font-weight: 600;
  color: #ffffff;
  text-decoration: none;
}

.meta-link:hover {
  color: #e05a1e;
}

/* Sections */
.section-muted {
  padding: 64px 16px;
  background-color: #f4f7f8;
}

.section-white {
  padding: 64px 16px;
  background-color: #ffffff;
}

.section-header {
  max-width: 640px;
  margin-bottom: 36px;
}

.section-kicker {
  font-size: 14px;
  font-weight: 700;
  color: #0f4c5c;
  margin: 0 0 6px 0;
}

.section-title {
  font-size: 28px;
  font-weight: 800;
  color: #182026;
  margin: 0;
}

.cards-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.service-card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #d9e2e6;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-num {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background-color: #0f4c5c;
  color: #ffffff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.service-card h3 {
  font-size: 20px;
  font-weight: 700;
  color: #182026;
  margin: 0;
}

.service-card p,
.why-card p {
  font-size: 14px;
  color: #4a5560;
  line-height: 1.65;
  margin: 0;
}

.why-card {
  padding: 24px;
  border-radius: 12px;
  background-color: #f4f7f8;
  border: 1px solid #d9e2e6;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.why-card h3 {
  font-size: 18px;
  font-weight: 700;
  color: #0f4c5c;
  margin: 0;
}

/* Assistant */
.assistant-box {
  max-width: 768px;
  margin-left: auto;
  margin-right: auto;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid #d9e2e6;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.assistant-kicker {
  font-size: 12px;
  font-weight: 700;
  color: #e05a1e;
  display: block;
  margin-bottom: 4px;
}

.assistant-title {
  font-size: 24px;
  font-weight: 800;
  color: #182026;
  margin: 0 0 6px 0;
}

.assistant-desc {
  font-size: 14px;
  color: #4a5560;
  margin: 0;
  line-height: 1.5;
}

.chat-log {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 320px;
  overflow-y: auto;
  padding: 16px;
  border-radius: 12px;
  background-color: #f4f7f8;
  border: 1px solid #d9e2e6;
}

.chat-bubble {
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.55;
  max-width: 85%;
  white-space: pre-wrap;
}

.chat-bubble-user {
  background-color: #0f4c5c;
  color: #ffffff;
  margin-right: auto;
}

.chat-bubble-bot {
  background-color: #ffffff;
  color: #182026;
  border: 1px solid #d9e2e6;
  margin-left: auto;
}

.chat-loading {
  font-size: 12px;
  color: #4a5560;
  padding: 0 8px;
}

.chat-form {
  display: flex;
  gap: 8px;
}

.chat-input {
  flex: 1;
  border-radius: 8px;
  border: 1px solid #d9e2e6;
  padding: 10px 14px;
  font-size: 14px;
  color: #182026;
  font-family: inherit;
}

.chat-input:focus {
  outline: none;
  border-color: #0f4c5c;
}

/* Footer */
.site-footer {
  margin-top: auto;
  background-color: #182026;
  color: #ffffff;
  padding: 40px 16px;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  font-size: 14px;
}

.footer-brand {
  font-weight: 800;
  font-size: 16px;
  margin: 0 0 4px 0;
}

.footer-sub {
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
}

.footer-contacts {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.footer-contacts p {
  margin: 0;
}

.footer-phone {
  color: #e05a1e;
  font-weight: 700;
  text-decoration: none;
}

.footer-mail {
  color: #ffffff;
  text-decoration: none;
}

.footer-mail:hover {
  color: #e05a1e;
}
