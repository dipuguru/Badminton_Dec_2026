<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#home" aria-label="HEER and AYUSHMAN home">
        <span class="brand-mark">H<span>&</span>A</span>
        <span class="brand-copy">BADMINTON<br><b>TOURNAMENT 2026</b></span>
      </a>

      <nav class="desktop-nav">
        <a href="#categories">Categories</a>
        <a href="#register">Register</a>
        <a href="#contact">Contact</a>
      </nav>

      <a class="nav-cta" href="#register">Register Now <span>↗</span></a>
    </header>

    <main>
      <section id="home" class="hero hero-fullscreen">
        <img :src="publicBase + 'images/heer-ayushman-hero.png'" class="hero-background"
          alt="Animated badminton boy and girl playing in a stadium" />

        <div class="hero-overlay"></div>

        <div class="hero-content">
          <div class="eyebrow"><span></span> THE COURT IS CALLING</div>

          <p class="presenter">
            A CELEBRATION OF SKILL, SPEED & SPORTSMANSHIP
          </p>

          <h1>HEER <em>&</em><br /><span>AYUSHMAN</span></h1>

          <div class="hero-rule">
            <span></span> BADMINTON TOURNAMENT <span></span>
          </div>

          <p class="hero-tagline">
            Play hard. Smash limits. Make your moment.
          </p>

          <div class="hero-meta">
            <div>
              <small>TOURNAMENT DATES</small>
              <strong>19–20 DEC <b>2026</b></strong>
            </div>

            <div class="meta-divider"></div>

            <div>
              <small>EVENT FORMAT</small>
              <strong>SINGLES <b>&</b> DOUBLES</strong>
            </div>
          </div>

          <div class="hero-actions">
            <a class="btn btn-gold" href="#register">
              Register for the tournament <span>→</span>
            </a>

            <a class="btn btn-outline" href="#categories">
              Explore categories
            </a>
          </div>
        </div>

        <div class="hero-bottom">
          <span>01 / 04</span>
          <span>SMASH YOUR LIMITS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section id="categories" class="categories-section compact-section">
        <div class="section-wrap">
          <div class="section-heading">
            <div>
              <div class="section-kicker">FIND YOUR MATCH</div>
              <h2>TOURNAMENT <span>CATEGORIES</span></h2>
            </div>

            <p>Choose your age group. Singles and doubles events available.</p>
          </div>

          <div class="category-grid">
            <article v-for="(category, index) in categories" :key="category" class="category-card">
              <span class="category-number">
                {{ String(index + 1).padStart(2, "0") }}
              </span>
              <h3>{{ category }}</h3>
            </article>
          </div>

          <div class="fee-strip">
            <span>SINGLES <b>₹{{ config.fees.singles }}</b></span>
            <span>DOUBLES <b>₹{{ config.fees.doubles }}</b></span>
          </div>
        </div>
      </section>

      <section id="register" class="registration section-wrap compact-section">
        <div class="section-kicker">YOUR GAME STARTS HERE</div>

        <div class="section-heading register-heading">
          <div>
            <h2>PLAYER <span>REGISTRATION</span></h2>
            <p>Fill in your details and complete payment to submit your entry.</p>
          </div>

          <div class="date-chip">19–20<br /><b>DEC 2026</b></div>
        </div>

        <form class="registration-form" @submit.prevent="submitRegistration">
          <div class="form-section-title">01 · PLAYER DETAILS</div>

          <div class="form-grid">
            <label>
              Player full name *
              <input v-model.trim="form.playerName" required maxlength="80" placeholder="Enter full name" />
            </label>

            <label>
              Mobile number *
              <input v-model.trim="form.mobile" required inputmode="numeric" pattern="[0-9+ -]{10,15}"
                placeholder="10-digit mobile number" />
            </label>

            <label>
              Email address
              <input v-model.trim="form.email" type="email" placeholder="name@example.com" />
            </label>

            <label>
              Date of birth *
              <input v-model="form.dob" type="date" required />
            </label>

            <label>
              Gender *
              <select v-model="form.gender" required>
                <option value="" disabled>Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Prefer not to say</option>
              </select>
            </label>

            <label>
              City *
              <input v-model.trim="form.city" required placeholder="Your city" />
            </label>
          </div>

          <div class="form-section-title">02 · EVENT DETAILS</div>

          <div class="form-grid event-grid">
            <label>
              Category *
              <select v-model="form.category" required>
                <option value="" disabled>Select category</option>
                <option v-for="category in categories" :key="category" :value="category">
                  {{ category }}
                </option>
              </select>
            </label>

            <label>
              Playing format *
              <select v-model="form.format" required>
                <option value="" disabled>Select format</option>
                <option>Singles</option>
                <option>Doubles</option>
              </select>
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner name *
              <input v-model.trim="form.partnerName" required placeholder="Partner's full name" />
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner mobile
              <input v-model.trim="form.partnerMobile" inputmode="numeric" placeholder="Partner's mobile number" />
            </label>
          </div>

          <div class="form-section-title">03 · PAYMENT</div>

          <div class="payment-panel">
            <div class="payment-copy">
              <h3>SCAN & PAY</h3>

              <p>
                Scan this QR code using Google Pay, PhonePe or any UPI app.
              </p>

              <img class="qr-image" :src="publicBase + config.qrImage" alt="Dipu Gaikwad UPI payment QR code" />

              <p class="upi-line">
                UPI ID <b>{{ config.upiId }}</b>
              </p>

              <p class="payee-line">
                Google Pay mobile:
                <b>+91 {{ config.googlePayNumber }}</b><br />
                Payee: Dipu Gaikwad
              </p>
            </div>

            <div class="payment-fields">
              <label>
                Amount paid (₹) *
                <input v-model.number="form.amount" type="number" min="1" required placeholder="Enter amount paid" />
              </label>

              <label>
                Payment screenshot *
                <input type="file" accept="image/png,image/jpeg,image/webp,application/pdf" required
                  @change="onFileChange" />
                <small>JPG, PNG, WEBP or PDF · Maximum 4 MB</small>
              </label>

              <p v-if="fileName" class="file-picked">
                ✓ {{ fileName }}
              </p>
            </div>
          </div>

          <label class="consent">
            <input v-model="form.consent" type="checkbox" required />
            I confirm my details are correct. My entry is subject to payment
            verification.
          </label>

          <p v-if="message" class="form-message" :class="messageType">
            {{ message }}
          </p>

          <button class="btn btn-gold submit-btn" type="submit" :disabled="submitting">
            {{ submitting ? "Submitting..." : "SUBMIT REGISTRATION →" }}
          </button>

          <p class="registration-note">{{ config.registrationNote }}</p>
        </form>
      </section>

      <section id="contact" class="contact-section compact-section">
        <div class="section-wrap contact-grid">
          <div>
            <div class="section-kicker">NEED HELP?</div>
            <h2>LET'S PLAY <span>TOGETHER.</span></h2>
            <p>
              Questions about registration or payment? Message the organisers.
            </p>
          </div>

          <div class="contact-card">
            <small>TOURNAMENT ORGANIZER</small>
            <strong>{{ config.organizerName }}</strong>
            <a :href="`tel:${config.organizerMobile}`">
              +91 {{ config.organizerMobile }} · Call ↗
            </a>

            <small>CO-ORDINATOR / WHATSAPP</small>
            <strong>{{ config.contactName }}</strong>
            <a :href="`tel:${config.contactMobile}`">
              +91 {{ config.contactMobile }} · Call ↗
            </a>
            <a :href="whatsappUrl" target="_blank" rel="noopener">
              WhatsApp Dipali ↗
            </a>

            <small>VENUE</small>
            <strong>{{ config.venue }}</strong>
            <a :href="config.venueMapUrl" target="_blank" rel="noopener">
              Get directions on Google Maps ↗
            </a>

            <small>DATES & TIMINGS</small>
            <strong>19–20 December 2026</strong>
            <strong>{{ config.eventTimings }} on both days</strong>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <a class="brand" href="#home">
        <span class="brand-mark">H<span>&</span>A</span>
        <span class="brand-copy">
          HEER & AYUSHMAN<br />
          <b>BADMINTON TOURNAMENT</b>
        </span>
      </a>

      <span>© 2026 HEER & AYUSHMAN. LET'S SMASH.</span>
    </footer>

    <div class="floating-actions">
      <a class="float-btn whatsapp" :href="whatsappUrl" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span>◔</span><b>WhatsApp</b>
      </a>

      <button class="float-btn chatbot-launch" type="button" @click="chatOpen = !chatOpen"
        aria-label="Open tournament chatbot">
        <span>✦</span><b>Ask us</b>
      </button>
    </div>

    <div v-if="chatOpen" class="chat-window">
      <div class="chat-header">
        <div>
          <b>TOURNAMENT ASSISTANT</b>
          <small>HEER & AYUSHMAN 2026</small>
        </div>

        <button type="button" @click="chatOpen = false" aria-label="Close chatbot">
          ×
        </button>
      </div>

      <div class="chat-messages">
        <div class="bot-message">
          Hi! 👋 Welcome to HEER & AYUSHMAN Badminton Tournament. What would you
          like to know?
        </div>

        <div v-for="(item, i) in chatMessages" :key="i" class="bot-message">
          {{ item }}
        </div>
      </div>

      <div class="chat-quick">
        <button v-for="q in quickQuestions" :key="q" type="button" @click="askQuestion(q)">
          {{ q }}
        </button>
      </div>

      <form class="chat-input" @submit.prevent="sendChat">
        <input v-model.trim="chatInput" placeholder="Type your question..." aria-label="Type your question" />
        <button type="submit" aria-label="Send message">➤</button>
      </form>
    </div>
  </div>
</template>

<script>
import { categories, tournamentConfig } from "./config";

export default {
  name: "App",

  data() {
    return {
      categories,
      config: tournamentConfig,

      form: {
        playerName: "",
        mobile: "",
        email: "",
        dob: "",
        gender: "",
        city: "",
        category: "",
        format: "",
        partnerName: "",
        partnerMobile: "",
        amount: "",
        utr: "",
        consent: false
      },

      paymentFile: null,
      fileName: "",
      submitting: false,
      message: "",
      messageType: "",
      chatOpen: false,
      chatInput: "",
      chatMessages: [],

      quickQuestions: [
        "Tournament dates",
        "Timings",
        "Categories",
        "Entry fees",
        "How to register",
        "Venue",
        "Organizers",
        "Contact"
      ]
    };
  },

  computed: {
    publicBase() {
      return process.env.BASE_URL || "/";
    },

    whatsappUrl() {
      return `https://wa.me/${this.config.whatsappNumber}?text=${encodeURIComponent(
        "Hi, I have a query about the HEER & AYUSHMAN Badminton Tournament on 19–20 December 2026."
      )}`;
    }
  },

  methods: {
    onFileChange(event) {
      const file = event.target.files && event.target.files[0];

      this.paymentFile = file || null;
      this.fileName = file ? file.name : "";

      if (file && file.size > 4 * 1024 * 1024) {
        this.message = "Please upload a payment screenshot smaller than 4 MB.";
        this.messageType = "error";
        this.paymentFile = null;
        this.fileName = "";
        event.target.value = "";
      } else {
        this.message = "";
        this.messageType = "";
      }
    },

    async submitRegistration() {
      if (!this.config.googleAppsScriptUrl) {
        this.message =
          "Registration is not connected yet. Please contact the organiser.";
        this.messageType = "error";
        return;
      }

      if (!this.paymentFile) {
        this.message = "Please upload your payment screenshot.";
        this.messageType = "error";
        return;
      }

      if (this.form.format === "Doubles" && !this.form.partnerName.trim()) {
        this.message = "Please enter your doubles partner's name.";
        this.messageType = "error";
        return;
      }

      this.submitting = true;
      this.message = "";

      try {
        const base64 = await this.fileToBase64(this.paymentFile);

        const payload = {
          ...this.form,
          tournament: this.config.name,
          tournamentDates: this.config.dates,
          paymentFileName: this.paymentFile.name,
          paymentFileType: this.paymentFile.type,
          paymentFileBase64: base64,
          submittedAt: new Date().toISOString()
        };

        const iframeName = "registration-submit-frame";
        let iframe = document.getElementById(iframeName);

        if (!iframe) {
          iframe = document.createElement("iframe");
          iframe.name = iframeName;
          iframe.id = iframeName;
          iframe.hidden = true;
          document.body.appendChild(iframe);
        }

        const formElement = document.createElement("form");
        formElement.method = "POST";
        formElement.action = this.config.googleAppsScriptUrl;
        formElement.target = iframeName;

        const hidden = document.createElement("input");
        hidden.type = "hidden";
        hidden.name = "payload";
        hidden.value = JSON.stringify(payload);

        formElement.appendChild(hidden);
        document.body.appendChild(formElement);
        formElement.submit();
        formElement.remove();

        this.message =
          "Your registration has been sent for processing. The organiser will verify your payment and confirm your entry.";
        this.messageType = "success";

        this.resetRegistrationForm();
      } catch (error) {
        console.error("Registration error:", error);

        this.message =
          "We could not prepare your registration. Please try again or contact the organiser on WhatsApp.";
        this.messageType = "error";
      } finally {
        this.submitting = false;
      }
    },

    resetRegistrationForm() {
      this.form = {
        playerName: "",
        mobile: "",
        email: "",
        dob: "",
        gender: "",
        city: "",
        category: "",
        format: "",
        partnerName: "",
        partnerMobile: "",
        amount: "",
        utr: "",
        consent: false
      };

      this.paymentFile = null;
      this.fileName = "";

      const fileInput = document.querySelector(
        '.registration-form input[type="file"]'
      );

      if (fileInput) {
        fileInput.value = "";
      }
    },

    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          const result = String(reader.result);
          resolve(result.split(",")[1]);
        };

        reader.onerror = () => {
          reject(new Error("Unable to read the payment file."));
        };

        reader.readAsDataURL(file);
      });
    },

    askQuestion(question) {
      const q = question.toLowerCase();
      let answer = "";

      if (q.includes("date") || q.includes("when")) {
        answer =
          "The HEER & AYUSHMAN Badminton Tournament is scheduled for 19 and 20 December 2026.";
      } else if (
        q.includes("time") ||
        q.includes("timing") ||
        q.includes("hour")
      ) {
        answer = `Tournament timings are ${this.config.eventTimings} on both 19 and 20 December 2026.`;
      } else if (q.includes("categor")) {
        answer = `Tournament categories: ${this.categories.join(", ")}.`;
      } else if (
        q.includes("fee") ||
        q.includes("price") ||
        q.includes("cost")
      ) {
        answer = `Entry fees: Singles ₹${this.config.fees.singles} and Doubles ₹${this.config.fees.doubles}.`;
      } else if (
        q.includes("register") ||
        q.includes("registration") ||
        q.includes("payment") ||
        q.includes("qr")
      ) {
        answer =
          "To register, fill in the Player Registration form, pay using the displayed UPI QR code, upload your payment screenshot (maximum 4 MB), and submit. Your entry is subject to organiser payment verification.";
      } else if (
        q.includes("venue") ||
        q.includes("location") ||
        q.includes("address") ||
        q.includes("direction") ||
        q.includes("map") ||
        q.includes("reach")
      ) {
        answer = `Venue: ${this.config.venue}. Get directions here: ${this.config.venueMapUrl}`;
      } else if (
        q.includes("organis") ||
        q.includes("organizer") ||
        q.includes("gurucharan")
      ) {
        answer = `Tournament organiser: ${this.config.organizerName}, +91 ${this.config.organizerMobile}. Coordinator: ${this.config.contactName}, +91 ${this.config.contactMobile}.`;
      } else if (
        q.includes("contact") ||
        q.includes("phone") ||
        q.includes("call") ||
        q.includes("whatsapp") ||
        q.includes("dipali")
      ) {
        answer = `You can contact ${this.config.organizerName} on +91 ${this.config.organizerMobile}, or ${this.config.contactName} on +91 ${this.config.contactMobile}. WhatsApp: https://wa.me/${this.config.whatsappNumber}`;
      } else {
        answer = `I can help with tournament dates, timings, categories, entry fees, registration, venue and organiser contacts. Venue: ${this.config.venue}. Timings: ${this.config.eventTimings}. Contact ${this.config.organizerName} (${this.config.organizerMobile}) or ${this.config.contactName} (${this.config.contactMobile}).`;
      }

      this.chatMessages.push(`You asked: ${question}`, answer);
    },

    sendChat() {
      if (!this.chatInput) return;

      const question = this.chatInput;
      this.chatInput = "";
      this.askQuestion(question);
    }
  }
};
</script>
