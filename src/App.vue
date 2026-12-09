<template>
  <div class="site-shell">

    <!-- HEADER -->

    <header class="topbar">
      <a class="brand" href="#home" aria-label="HEER POWER RALLY home">
        <img :src="publicBase + 'images/logo.png'" class="brand-logo" alt="HEER POWER RALLY" />
      </a>

      <!-- DESKTOP NAVIGATION -->
      <nav class="desktop-nav">
        <a href="#rules">Rules</a>
        <a href="#register">Register</a>
        <a href="#contact">Contact</a>
      </nav>

      <a class="nav-cta desktop-cta" href="#register">
        Register Now <span>↗</span>
      </a>

      <!-- MOBILE MENU BUTTON -->
      <button class="mobile-menu-btn" type="button" @click="mobileMenuOpen = !mobileMenuOpen"
        :aria-expanded="mobileMenuOpen" aria-label="Toggle navigation menu">
        <span v-if="!mobileMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>

      <!-- MOBILE NAVIGATION -->
      <nav class="mobile-nav" :class="{ 'mobile-nav-open': mobileMenuOpen }">
        <a href="#rules" @click="mobileMenuOpen = false">Rules</a>
        <a href="#register" @click="mobileMenuOpen = false">Register</a>
        <a href="#contact" @click="mobileMenuOpen = false">Contact</a>
        <a href="#register" class="mobile-register" @click="mobileMenuOpen = false">
          Register Now ↗
        </a>
      </nav>
    </header>


    <main>

      <!-- HERO -->
      <section id="home" class="hero hero-fullscreen">
        <img :src="publicBase + 'images/heer-ayushman-hero.png'" class="hero-background"
          alt="HEER POWER RALLY badminton tournament" />

        <div class="hero-overlay"></div>

        <div class="hero-content">
          <div class="eyebrow">
            <span></span> THE COURT IS CALLING
          </div>

          <p class="presenter">
            PRESENTING A CELEBRATION OF SKILL, SPEED & SPORTSMANSHIP
          </p>

          <h1>
            HEER<br />
            <span>POWER RALLY</span>
          </h1>

          <div class="hero-rule">
            <span></span> BADMINTON TOURNAMENT 2026 <span></span>
          </div>

          <p class="hero-tagline">
            Play hard. Smash limits. Make your moment.
          </p>

          <div class="hero-meta">
            <div>
              <small>TOURNAMENT DATE</small>
              <strong>13 DEC <b>2026</b></strong>
            </div>

            <div class="meta-divider"></div>

            <div>
              <small>TOURNAMENT VENUE</small>
              <strong>TRIPLE A ARENA</strong>
            </div>
          </div>



          <div class="hero-actions">
            <a class="btn btn-gold" href="#register">
              Register for the tournament <span>→</span>
            </a>

            <a class="btn btn-outline" href="#contact">
              Venue & Contact
            </a>
          </div>
        </div>

        <div class="hero-bottom">
          <span>01 / 03</span>
          <span>HEER POWER RALLY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <!-- RULES AND REGULATIONS -->


      <section id="rules" class="rules-section compact-section">
        <div class="section-wrap">

          <div class="section-heading">
            <div>
              <div class="section-kicker">PLAY FAIR. PLAY STRONG.</div>
              <h2>RULES & <span>REGULATIONS</span></h2>
            </div>
          </div>

          <div class="rules-grid">

            <article class="rules-card">
              <h3>GAME & MATCH RULES</h3>
              <ul class="rules-list">
                <li><span>✓</span> Mavis 350 shuttlecocks will be used.</li>
                <li><span>✓</span> Umpire's and management's decision will be final.</li>
                <li><span>✓</span> 15 points, best of 3 games, extension up to 21.</li>
                <li><span>✓</span> Valid age proof is mandatory.</li>
                <li><span>✓</span> Walkover after 30 minutes of match announcement.</li>
              </ul>
            </article>

            <article class="rules-card">
              <h3>PARTICIPATION & PAYMENT</h3>
              <ul class="rules-list">
                <li><span>✓</span> Age criteria must be followed.</li>
                <li><span>✓</span> Online / UPI payments only.</li>
                <li><span>✓</span> No spot entries or cash payments.</li>
                <li><span>✓</span> Only paid entries qualify for the draw.</li>
              </ul>
            </article>

          </div>

          <!-- PRIZES -->
          <div class="doubles-rules">
            <div class="doubles-rules-heading">
              <span class="section-kicker">REWARDS & RECOGNITION</span>
              <h3>🏆 PRIZES & <span>CASH PRIZES</span></h3>
              <p>Trophies for all Winners & Runners-up.</p>
            </div>

            <div class="doubles-rule-grid">

              <div class="doubles-rule-card">
                <span class="rule-age">₹3,000</span>
                <div>
                  <b>SINGLES WINNER</b>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">₹1,500</span>
                <div>
                  <b>SINGLES RUNNER-UP</b>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">₹4,500</span>
                <div>
                  <b>DOUBLES WINNERS</b>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">₹2,000</span>
                <div>
                  <b>DOUBLES RUNNERS-UP</b>
                </div>
              </div>

            </div>

            <div class="prize-eligibility">
              <h4>CASH PRIZE BASED ON CONFIRMED ENTRIES</h4>
              <div class="prize-eligibility-grid">
                <div><strong>16+ ENTRIES</strong><b>100%</b></div>
                <div><strong>12–15 ENTRIES</strong><b>50%</b></div>
                <div><strong>9–11 ENTRIES</strong><b>25%</b></div>
              </div>
              <p>Prize eligibility is calculated separately for each category.</p>
            </div>
          </div>

          <!-- JUNIOR DOUBLES AGE RULES -->
          <div class="doubles-rules">
            <div class="doubles-rules-heading">
              <span class="section-kicker">JUNIOR TOURNAMENT</span>
              <h3>DOUBLES <span>AGE RULES</span></h3>
              <p>Players can participate in their respective or a younger age group.</p>
            </div>

            <div class="doubles-rule-grid">

              <div class="doubles-rule-card">
                <span class="rule-age">U13</span>
                <div><b>UNDER 13</b>
                  <p>U13 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U15</span>
                <div><b>UNDER 15</b>
                  <p>U15 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U17</span>
                <div><b>UNDER 17</b>
                  <p>U17 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U19</span>
                <div><b>UNDER 19</b>
                  <p>U19 or below.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      <!-- REGISTRATION -->
      <section id="register" class="registration section-wrap compact-section">

        <div class="section-kicker">YOUR GAME STARTS HERE</div>

        <div class="section-heading register-heading">
          <div>
            <h2>PLAYER <span>REGISTRATION</span></h2>
            <p>Fill in your details and complete payment to submit your entry.</p>
          </div>

          <div class="date-chip">
            13TH<br />
            <b>DEC 2026</b>
          </div>
        </div>

        <form class="registration-form" novalidate @submit.prevent="submitRegistration">

          <div class="form-section-title">01 · PLAYER DETAILS</div>

          <div class="form-grid">
            <label>
              Player full name *
              <input v-model.trim="form.playerName" required maxlength="80" placeholder="Enter full name" />
            </label>

            <label>
              Mobile number *
              <input v-model.trim="form.mobile" type="tel" required inputmode="numeric" maxlength="10"
                pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number"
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
              Tournament event *
              <select v-model="form.category" required>
                <option value="" disabled>Select your event</option>

                <optgroup label="JUNIOR — BOYS SINGLES">
                  <option v-for="age in juniorSinglesAges" :key="'boys-' + age">
                    Boys Singles - {{ age }}
                  </option>
                </optgroup>

                <optgroup label="JUNIOR — GIRLS SINGLES">
                  <option v-for="age in juniorSinglesAges" :key="'girls-' + age">
                    Girls Singles - {{ age }}
                  </option>
                </optgroup>

                <optgroup label="JUNIOR — DOUBLES">
                  <option v-for="age in juniorDoublesAges" :key="'jd-' + age">
                    Junior Doubles - {{ age }}
                  </option>
                </optgroup>

                <optgroup label="SENIOR — OPEN CATEGORY">
                  <option value="Open - MS (Men's Singles)">Open - MS (Men's Singles)</option>
                  <option value="Open - WS (Women's Singles)">Open - WS (Women's Singles)</option>
                  <option value="Open - MD (Men's Doubles)">Open - MD (Men's Doubles)</option>
                  <option value="Open - WD (Women's Doubles)">Open - WD (Women's Doubles)</option>
                  <option value="Open - XD (Mixed Doubles: 1 Man + 1 Woman)">Open - XD (Mixed Doubles: 1 Man + 1 Woman)
                  </option>
                </optgroup>

                <optgroup label="SENIOR — 30+">
                  <option value="30+ - MS (Men's Singles)">30+ - MS (Men's Singles)</option>
                  <option value="30+ - MD (Men's Doubles)">30+ - MD (Men's Doubles)</option>
                </optgroup>

                <optgroup label="SENIOR — 40+">
                  <option value="40+ - MS (Men's Singles)">40+ - MS (Men's Singles)</option>
                  <option value="40+ - MD (Men's Doubles)">40+ - MD (Men's Doubles)</option>
                </optgroup>

                <optgroup label="SENIOR — COMBINED DOUBLES">
                  <option value="Combined 70+ Doubles">Combined 70+ Doubles</option>
                  <option value="Combined 80+ Doubles">Combined 80+ Doubles</option>
                </optgroup>
              </select>
            </label>

            <label>
              Playing format *
              <select v-model="form.format" required>
                <option value="" disabled>Select playing format</option>
                <option value="Singles">Singles</option>
                <option value="Doubles">Doubles</option>
              </select>
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner name *
              <input v-model.trim="form.partnerName" required maxlength="80" placeholder="Partner's full name" />
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner mobile
              <input v-model.trim="form.partnerMobile" type="tel" inputmode="numeric" maxlength="10"
                pattern="[6-9][0-9]{9}" placeholder="Partner's 10-digit mobile" />
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner date of birth *
              <input v-model="form.partnerDob" type="date" required />
            </label>

            <label v-if="form.format === 'Doubles'">
              Partner gender *
              <select v-model="form.partnerGender" required>
                <option value="" disabled>Select partner gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
          </div>



          <div class="form-section-title">03 · PAYMENT</div>

          <div class="payment-panel">

            <div class="payment-copy">
              <h3>SCAN & PAY</h3>

              <p>Scan this QR code using Google Pay, PhonePe or any UPI app.</p>

              <img class="qr-image" :src="publicBase + config.qrImage" alt="UPI payment QR code" />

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
                <input v-model.number="form.amount" type="number" min="1" step="1" required
                  placeholder="Enter exact amount paid" />
              </label>

              <p v-if="expectedAmount" class="expected-fee">
                Expected amount: <strong>₹{{ expectedAmount }}</strong>
              </p>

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
            I confirm my details are correct. My entry is subject to payment verification.
          </label>

          <p v-if="message" class="form-message" :class="messageType">
            {{ message }}
          </p>

          <button class="btn btn-gold submit-btn" type="submit" :disabled="submitting">
            {{ submitting ? "Submitting..." : "SUBMIT REGISTRATION →" }}
          </button>


          <div v-if="message" class="registration-message" :class="messageType" role="alert">
            <strong v-if="messageType === 'success'">
              ✓ REGISTRATION SUCCESSFUL!
            </strong>

            <strong v-else>
              REGISTRATION ERROR
            </strong>


          </div>

          <p class="registration-note">
            {{ config.registrationNote }}
          </p>


        </form>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="contact-section compact-section">
        <div class="section-wrap">

          <div class="section-kicker">WE'RE HERE TO HELP</div>

          <div class="section-heading contact-heading">
            <div>
              <h2>LET'S PLAY <span>TOGETHER.</span></h2>
              <p>
                Have questions about registration, payments or tournament events?
                Get in touch with our team.
              </p>
            </div>
            <div class="contact-highlight">
              <span>🏸</span>
              <strong>READY TO SMASH?</strong>
              <p>We're just a message away!</p>
            </div>
          </div>

          <div class="contact-grid">

            <div class="contact-card">
              <div class="contact-card-title">
                <span class="contact-icon">☎</span>
                <div>
                  <h3>CONTACT OUR TEAM</h3>
                  <p>Reach out for any tournament assistance.</p>
                </div>
              </div>

              <div class="contact-person">
                <small>TOURNAMENT ORGANIZER</small>
                <strong>{{ config.organizerName }}</strong>
                <a :href="`tel:${config.organizerMobile}`">
                  +91 {{ config.organizerMobile }} <span>CALL ↗</span>
                </a>
              </div>

              <div class="contact-divider"></div>

              <div class="contact-person">
                <small>COORDINATOR</small>
                <strong>{{ config.contactName }}</strong>
                <a :href="`tel:${config.contactMobile}`">
                  +91 {{ config.contactMobile }} <span>CALL ↗</span>
                </a>
              </div>

              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="contact-whatsapp">
                <span>✆</span>
                CHAT WITH US ON WHATSAPP ↗
              </a>
            </div>

            <div class="contact-card event-info-card">

              <div class="contact-card-title">
                <span class="contact-icon">📍</span>
                <div>
                  <h3>EVENT INFORMATION</h3>
                  <p>Everything you need to know before arriving.</p>
                </div>
              </div>

              <div class="event-info-item">
                <small>TOURNAMENT VENUE</small>
                <strong>{{ config.venue }}</strong>

                <a :href="config.venueMapUrl" target="_blank" rel="noopener noreferrer">
                  GET DIRECTIONS ON GOOGLE MAPS ↗
                </a>
              </div>

              <div class="contact-divider"></div>

              <div class="event-info-row">
                <div>
                  <small>TOURNAMENT DATES</small>
                  <strong>{{ config.dates }}</strong>
                </div>

                <div>
                  <small>EVENT TIMINGS</small>
                  <strong>{{ config.eventTimings }}</strong>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </main>

    <!-- FOOTER -->
    <footer class="site-footer">
      <div class="footer-main">

        <a class="footer-brand" href="#home">
          <img :src="publicBase + 'images/logo.png'" class="footer-logo" alt="HEER POWER RALLY" />
        </a>

        <div class="footer-title">
          <h3>HEER <span>POWER RALLY</span></h3>
          <p>BADMINTON TOURNAMENT 2026</p>
        </div>

        <div class="footer-event">
          <span>TOURNAMENT DATES</span>
          <strong>{{ config.dates }}</strong>
        </div>

        <a :href="`https://wa.me/${config.whatsappNumber}`" target="_blank" rel="noopener noreferrer"
          class="footer-contact">
          <span>CONTACT / WHATSAPP</span>
          <strong>+91 {{ config.whatsappDisplay }}</strong>
        </a>

      </div>

      <div class="footer-bottom">
        <span>© 2026 HEER POWER RALLY. ALL RIGHTS RESERVED.</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>LET'S SMASH. 🏸</span>
      </div>
    </footer>

    <!-- FLOATING ACTIONS -->
    <div class="floating-actions">

      <a class="float-btn whatsapp" :href="whatsappUrl" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span>◔</span>
        <b>WhatsApp</b>
      </a>

      <button class="float-btn chatbot-launch" @click="chatOpen = !chatOpen" aria-label="Open tournament chatbot">
        <span>✦</span>
        <b>Ask us</b>
      </button>

    </div>

    <!-- CHATBOT -->
    <div v-if="chatOpen" class="chat-window">

      <div class="chat-header">
        <div>
          <b>TOURNAMENT ASSISTANT</b>
          <small>HEER POWER RALLY 2026</small>
        </div>

        <button @click="chatOpen = false" aria-label="Close chatbot">×</button>
      </div>

      <div class="chat-messages">
        <div class="bot-message">
          Hi! 👋 Welcome to HEER POWER RALLY Badminton Tournament.
          What would you like to know?
        </div>

        <div v-for="(item, i) in chatMessages" :key="i" class="bot-message">
          {{ item }}
        </div>
      </div>

      <div class="chat-quick">
        <button v-for="q in quickQuestions" :key="q" @click="askQuestion(q)">
          {{ q }}
        </button>
      </div>

      <form class="chat-input" @submit.prevent="sendChat">
        <input v-model.trim="chatInput" placeholder="Type your question..." aria-label="Type your question" />
        <button type="submit">➤</button>
      </form>

    </div>

  </div>
</template>




<script>
import { tournamentConfig } from "./config";

const TOURNAMENT_DATE = "2026-12-13";
const MAX_FILE_SIZE = 4 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf"
];

export default {
  name: "App",

  data() {
    return {
      config: tournamentConfig,
      mobileMenuOpen: false,
      juniorSinglesAges: ["U9", "U11", "U13", "U15", "U17", "U19"],
      juniorDoublesAges: ["U13", "U15", "U17", "U19"],
      openEvents: ["MS", "WS", "MD", "WD", "XD"],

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
        partnerDob: "",
        partnerGender: "",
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
        `Hi, I have a query about ${this.config.name} on ${this.config.dates}.`
      )}`;
    },

    playerAgeOnTournamentDate() {
      return this.calculateAge(this.form.dob);
    },

    partnerAgeOnTournamentDate() {
      return this.calculateAge(this.form.partnerDob);
    },

    expectedFormat() {
      return this.getCategoryFormat(this.form.category);
    },

    expectedAmount() {
      if (this.expectedFormat === "Singles") {
        return Number(this.config.fees.singles);
      }

      if (this.expectedFormat === "Doubles") {
        return Number(this.config.fees.doubles);
      }

      return 0;
    },

    formatMismatch() {
      return Boolean(
        this.form.category &&
        this.form.format &&
        this.expectedFormat &&
        this.form.format !== this.expectedFormat
      );
    },

    amountMismatch() {
      if (
        !this.form.category ||
        !this.expectedAmount ||
        this.form.amount === "" ||
        this.form.amount === null
      ) {
        return false;
      }

      return Number(this.form.amount) !== this.expectedAmount;
    }
  },

  watch: {
    "form.category"() {
      // Do not clear a success message when the form is reset.
      if (this.messageType !== "success") {
        this.message = "";
        this.messageType = "";
      }

      const required = this.getCategoryFormat(this.form.category);

      if (required) {
        this.form.format = required;
      } else {
        this.form.format = "";
      }

      this.form.partnerName = "";
      this.form.partnerMobile = "";
      this.form.partnerDob = "";
      this.form.partnerGender = "";
      this.form.amount = "";
    },

    "form.format"(value) {
      if (value !== "Doubles") {
        this.form.partnerName = "";
        this.form.partnerMobile = "";
        this.form.partnerDob = "";
        this.form.partnerGender = "";
      }
    }
  },

  methods: {
    showError(message) {
      this.message = message;
      this.messageType = "error";
    },

    calculateAge(dob) {
      if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
        return null;
      }

      const [y, m, d] = dob.split("-").map(Number);
      const birth = new Date(y, m - 1, d);

      if (
        birth.getFullYear() !== y ||
        birth.getMonth() !== m - 1 ||
        birth.getDate() !== d
      ) {
        return null;
      }

      const [ty, tm, td] = TOURNAMENT_DATE.split("-").map(Number);
      let age = ty - y;

      if (new Date(ty, tm - 1, td) < new Date(ty, m - 1, d)) {
        age--;
      }

      return age;
    },

    getCategoryFormat(category) {
      const value = String(category || "").trim().toUpperCase();

      if (!value) return "";

      const eventMatch = value.match(
        /(?:^|[^A-Z0-9])(MS|WS|MD|WD|XD)(?:$|[^A-Z0-9])/
      );

      if (eventMatch) {
        return ["MS", "WS"].includes(eventMatch[1])
          ? "Singles"
          : "Doubles";
      }

      if (value.includes("DOUBLES")) return "Doubles";
      if (value.includes("SINGLES")) return "Singles";

      return "";
    },

    getEventCode(category) {
      const value = String(category || "").trim().toUpperCase();

      const match = value.match(
        /(?:^|[^A-Z0-9])(MS|WS|MD|WD|XD)(?:$|[^A-Z0-9])/
      );

      return match ? match[1] : "";
    },

    validatePlayer(person, role = "Player") {
      if (!person.name || !person.name.trim()) {
        return `${role}: please enter the full name.`;
      }

      if (
        role === "Player" &&
        !/^[6-9]\d{9}$/.test(String(person.mobile || "").trim())
      ) {
        return "Please enter a valid 10-digit Indian mobile number.";
      }

      if (!person.dob) {
        return `${role}: please select date of birth.`;
      }

      const age = this.calculateAge(person.dob);

      if (age === null || age < 0) {
        return `${role}: please enter a valid date of birth that is not after the tournament date.`;
      }

      if (!person.gender || !["Male", "Female"].includes(person.gender)) {
        return `${role}: please select Male or Female.`;
      }

      return "";
    },

    validateRegistration() {
      const f = this.form;
      const cat = String(f.category || "").trim().toUpperCase();

      // 1. Player details
      if (!f.playerName || !f.playerName.trim()) {
        this.showError("Please enter the player's full name.");
        return false;
      }

      if (!/^[6-9]\d{9}$/.test(String(f.mobile || "").trim())) {
        this.showError("Please enter a valid 10-digit Indian mobile number.");
        return false;
      }

      if (
        f.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())
      ) {
        this.showError("Please enter a valid email address.");
        return false;
      }

      if (!f.dob) {
        this.showError("Please select the player's date of birth.");
        return false;
      }

      const age = this.calculateAge(f.dob);

      if (age === null || age < 0) {
        this.showError("Please enter a valid date of birth.");
        return false;
      }

      if (!["Male", "Female"].includes(f.gender)) {
        this.showError("Please select Male or Female.");
        return false;
      }

      if (!f.city || !f.city.trim()) {
        this.showError("Please enter the player's city.");
        return false;
      }

      // 2. Event and format
      if (!cat) {
        this.showError("Please select a tournament event.");
        return false;
      }

      const requiredFormat = this.getCategoryFormat(f.category);
      const eventCode = this.getEventCode(f.category);

      if (!requiredFormat) {
        this.showError("Invalid tournament event. Please select a valid event.");
        return false;
      }

      if (f.format !== requiredFormat) {
        this.showError(`This event requires ${requiredFormat} format.`);
        return false;
      }

      // 3. Junior age eligibility
      const juniorMatch = cat.match(/\bU(9|11|13|15|17|19)\b/);

      if (juniorMatch && age >= Number(juniorMatch[1])) {
        this.showError(
          `The player must be below ${juniorMatch[1]} years.`
        );
        return false;
      }

      // 4. Senior age eligibility
      if (cat.includes("30+") && age < 30) {
        this.showError("The player must be at least 30 years old.");
        return false;
      }

      if (cat.includes("40+") && age < 40) {
        this.showError("The player must be at least 40 years old.");
        return false;
      }

      // 5. Player gender
      const boysSingles = cat.includes("BOYS SINGLES");
      const girlsSingles = cat.includes("GIRLS SINGLES");

      if (
        (boysSingles || eventCode === "MS" || eventCode === "MD") &&
        f.gender !== "Male"
      ) {
        this.showError("This event requires a male player.");
        return false;
      }

      if (
        (girlsSingles || eventCode === "WS" || eventCode === "WD") &&
        f.gender !== "Female"
      ) {
        this.showError("This event requires a female player.");
        return false;
      }

      // 6. Doubles partner validation
      if (requiredFormat === "Doubles") {
        if (!f.partnerName || !f.partnerName.trim()) {
          this.showError("Please enter your doubles partner's full name.");
          return false;
        }

        if (!/^[6-9]\d{9}$/.test(String(f.partnerMobile || "").trim())) {
          this.showError("Please enter a valid 10-digit partner mobile number.");
          return false;
        }

        if (!f.partnerDob) {
          this.showError("Please enter your partner's date of birth.");
          return false;
        }

        const partnerAge = this.calculateAge(f.partnerDob);

        if (partnerAge === null || partnerAge < 0) {
          this.showError("Please enter a valid partner date of birth.");
          return false;
        }

        if (!["Male", "Female"].includes(f.partnerGender)) {
          this.showError("Please select your partner's gender.");
          return false;
        }

        if (juniorMatch && partnerAge >= Number(juniorMatch[1])) {
          this.showError(
            `Both players must be below ${juniorMatch[1]} years.`
          );
          return false;
        }

        if (cat.includes("30+") && partnerAge < 30) {
          this.showError("Both players must be at least 30 years old.");
          return false;
        }

        if (cat.includes("40+") && partnerAge < 40) {
          this.showError("Both players must be at least 40 years old.");
          return false;
        }

        if (cat.includes("COMBINED 70+") && age + partnerAge < 70) {
          this.showError("Combined age must be at least 70 years.");
          return false;
        }

        if (cat.includes("COMBINED 80+") && age + partnerAge < 80) {
          this.showError("Combined age must be at least 80 years.");
          return false;
        }

        if (
          eventCode === "MD" &&
          (f.gender !== "Male" || f.partnerGender !== "Male")
        ) {
          this.showError("Both players in Men's Doubles must be male.");
          return false;
        }

        if (
          eventCode === "WD" &&
          (f.gender !== "Female" || f.partnerGender !== "Female")
        ) {
          this.showError("Both players in Women's Doubles must be female.");
          return false;
        }

        if (
          eventCode === "XD" &&
          f.gender === f.partnerGender
        ) {
          this.showError(
            "Mixed Doubles requires one male and one female player."
          );
          return false;
        }
      }

      // 7. Exact fee
      if (
        !Number.isFinite(Number(f.amount)) ||
        Number(f.amount) !== this.expectedAmount
      ) {
        this.showError(
          `The exact ${requiredFormat} entry fee is ₹${this.expectedAmount}.`
        );
        return false;
      }

      // 8. Payment screenshot
      if (!this.paymentFile) {
        this.showError("Please upload your payment screenshot.");
        return false;
      }

      if (!ALLOWED_FILE_TYPES.includes(this.paymentFile.type)) {
        this.showError("Upload only JPG, PNG, WEBP or PDF files.");
        return false;
      }

      if (
        this.paymentFile.size <= 0 ||
        this.paymentFile.size > MAX_FILE_SIZE
      ) {
        this.showError(
          "Payment proof must be a non-empty file of maximum 4 MB."
        );
        return false;
      }

      // 9. Consent
      if (!f.consent) {
        this.showError("Please confirm that your details are correct.");
        return false;
      }

      return true;
    },

    onFileChange(event) {
      const file = event.target.files && event.target.files[0];

      this.paymentFile = file || null;
      this.fileName = file ? file.name : "";

      if (!file) {
        this.message = "";
        this.messageType = "";
        return;
      }

      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        this.paymentFile = null;
        this.fileName = "";
        event.target.value = "";

        return this.showError(
          "Invalid file type. Upload JPG, PNG, WEBP or PDF."
        );
      }

      if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
        this.paymentFile = null;
        this.fileName = "";
        event.target.value = "";

        return this.showError(
          "Payment proof must be a non-empty file of maximum 4 MB."
        );
      }

      this.message = "";
      this.messageType = "";
    },

    async submitRegistration() {
      this.message = "";
      this.messageType = "";

      if (this.submitting) return;

      if (!this.validateRegistration()) return;

      if (!this.config.googleAppsScriptUrl) {
        this.showError(
          "Registration service is not configured. Please contact the organiser."
        );
        return;
      }

      this.submitting = true;

      let listener;
      let timeoutId;
      let formElement;

      try {
        const base64 = await this.fileToBase64(this.paymentFile);

        const requestId = `HPR-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 10)}`;

        const payload = {
          ...this.form,

          amount: this.expectedAmount,
          expectedFormat: this.expectedFormat,
          expectedAmount: this.expectedAmount,

          playerAgeOnTournamentDate: this.playerAgeOnTournamentDate,
          partnerAgeOnTournamentDate: this.partnerAgeOnTournamentDate,

          tournament: this.config.name,
          tournamentDates: this.config.dates,
          tournamentDate: TOURNAMENT_DATE,

          paymentFileName: this.paymentFile.name,
          paymentFileType: this.paymentFile.type,
          paymentFileBase64: base64,

          requestId,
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

        const response = await new Promise((resolve, reject) => {
          listener = (event) => {
            const responseData = event.data;

            if (
              !responseData ||
              typeof responseData !== "object" ||
              responseData.type !== "HPR_REGISTRATION_RESULT" ||
              responseData.requestId !== requestId
            ) {
              return;
            }

            window.removeEventListener("message", listener);
            clearTimeout(timeoutId);

            resolve(responseData);
          };

          window.addEventListener("message", listener);

          timeoutId = setTimeout(() => {
            window.removeEventListener("message", listener);

            reject(
              new Error(
                "Registration confirmation was not received. Please contact the organiser before submitting again."
              )
            );
          }, 35000);

          formElement = document.createElement("form");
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
        });

        if (!response.success) {
          throw new Error(
            response.message || "The server rejected this registration."
          );
        }

        // Reset the form first.
        this.resetRegistrationForm();

        // Set the success message AFTER reset.
        this.message =
          "Your registration for HEER POWER RALLY has been submitted successfully! join whatsapp group https://chat.whatsapp.com/DJymuYwrGymJnLvb6txLGE";

        this.messageType = "success";

        // Scroll to the success message below the submit button.
        this.$nextTick(() => {
          const successElement = this.$el.querySelector(
            ".registration-message.success"
          );

          if (successElement) {
            successElement.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
        });

      } catch (error) {
        console.error("Registration error:", error);

        this.showError(
          error.message ||
          "Registration could not be confirmed. Please contact the organiser before retrying."
        );

      } finally {
        if (listener) {
          window.removeEventListener("message", listener);
        }

        if (timeoutId) {
          clearTimeout(timeoutId);
        }

        if (formElement && formElement.parentNode) {
          formElement.remove();
        }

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
        partnerDob: "",
        partnerGender: "",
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
          resolve(String(reader.result).split(",")[1]);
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
        answer = `The ${this.config.name} tournament is on ${this.config.dates}.`;

      } else if (
        q.includes("time") ||
        q.includes("timing") ||
        q.includes("hour")
      ) {
        answer = `Tournament timings are ${this.config.eventTimings} on ${this.config.dates}.`;

      } else if (
        q.includes("categor") ||
        q.includes("event")
      ) {
        answer =
          "Available events are listed in the Tournament Event dropdown in the registration form. Choose your event there.";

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
          "To register, complete the form, pay using the displayed UPI QR code, upload your payment proof (maximum 4 MB), and submit. Your entry is subject to organiser payment verification.";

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
        answer = `I can help with tournament dates, timings, entry fees, registration, venue and organiser contacts. Venue: ${this.config.venue}. Timings: ${this.config.eventTimings}. Singles: ₹${this.config.fees.singles}; Doubles: ₹${this.config.fees.doubles}.`;
      }

      this.chatMessages.push(
        `You asked: ${question}`,
        answer
      );
    },

    sendChat() {
      if (!this.chatInput || !this.chatInput.trim()) return;

      const question = this.chatInput.trim();
      this.chatInput = "";

      this.askQuestion(question);
    }
  }
};
</script>
