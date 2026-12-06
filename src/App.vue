<template>
  <div class="site-shell">

    <!-- HEADER -->
    <header class="topbar">
      <a class="brand" href="#home" aria-label="HEER POWER RALLY home">
        <img :src="publicBase + 'images/logo.png'" class="brand-logo" alt="HEER POWER RALLY" />
      </a>

      <nav class="desktop-nav">
        <a href="#categories">Categories</a>
        <a href="#rules">Rules</a>
        <a href="#register">Register</a>
        <a href="#contact">Contact</a>
      </nav>

      <a class="nav-cta" href="#register">
        Register Now <span>↗</span>
      </a>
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
              <small>TOURNAMENT DATES</small>
              <strong>19–20 DEC <b>2026</b></strong>
            </div>

            <div class="meta-divider"></div>

            <div>
              <small>EVENT CATEGORIES</small>
              <strong>JUNIORS <b>&</b> SENIORS</strong>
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
          <span>HEER POWER RALLY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <!-- CATEGORIES -->
      <section id="categories" class="categories-section compact-section">
        <div class="section-wrap">

          <div class="section-kicker">FIND YOUR EVENT</div>

          <div class="section-heading">
            <div>
              <h2>TOURNAMENT <span>CATEGORIES</span></h2>
            </div>
            <p>From rising junior stars to experienced senior players.</p>
          </div>

          <div class="category-summary">

            <div class="category-card">
              <div class="category-card-heading">
                <span class="category-icon">🏸</span>
                <h3>JUNIOR EVENTS</h3>
              </div>

              <div class="category-detail">
                <h4>BOYS & GIRLS SINGLES</h4>
                <div class="age-tags">
                  <span>U9</span>
                  <span>U11</span>
                  <span>U13</span>
                  <span>U15</span>
                  <span>U17</span>
                  <span>U19</span>
                </div>
              </div>

              <div class="category-detail">
                <h4>JUNIOR DOUBLES</h4>
                <div class="age-tags">
                  <span>U13</span>
                  <span>U15</span>
                  <span>U17</span>
                  <span>U19</span>
                </div>
              </div>
            </div>

            <div class="category-card">
              <div class="category-card-heading">
                <span class="category-icon">🏆</span>
                <h3>SENIOR EVENTS</h3>
              </div>

              <div class="category-detail">
                <h4>OPEN CATEGORY</h4>
                <div class="event-tags">
                  <span>MS <small>Men's Singles</small></span>
                  <span>WS <small>Women's Singles</small></span>
                  <span>MD <small>Men's Doubles</small></span>
                  <span>WD <small>Women's Doubles</small></span>
                  <span>XD <small>Mixed Doubles</small></span>
                </div>
              </div>

              <div class="category-detail">
                <h4>VETERAN CATEGORIES</h4>
                <div class="event-tags">
                  <span>30+ <small>MS / MD</small></span>
                  <span>40+ <small>MS / MD</small></span>
                  <span>70+ <small>Combined Doubles</small></span>
                  <span>80+ <small>Combined Doubles</small></span>
                </div>
              </div>
            </div>

          </div>

          <p class="category-note">
            <b>MD:</b> Two men &nbsp; | &nbsp;
            <b>WD:</b> Two women &nbsp; | &nbsp;
            <b>XD:</b> One man + one woman
          </p>

          <div class="fee-strip">
            <span>SINGLES <b>₹{{ config.fees.singles }}</b></span>
            <span>DOUBLES <b>₹{{ config.fees.doubles }}</b></span>
          </div>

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
                <li><span>✓</span> Match format: 15 points, best of 3, with extension up to 21.</li>
                <li><span>✓</span> All participants must carry valid age proof.</li>
                <li><span>✓</span> Walkover will be given if the player fails to report within 30 minutes after match
                  announcement.</li>
              </ul>
            </article>

            <article class="rules-card">
              <h3>PARTICIPATION & PAYMENT</h3>

              <ul class="rules-list">
                <li><span>✓</span> Minimum 12+ confirmed entries required for 30% declared cash prize.</li>
                <li><span>✓</span> Following age criteria is mandatory.</li>
                <li><span>✓</span> Only ONLINE / UPI payments will be accepted.</li>
                <li><span>✓</span> Spot entries and cash payments are NOT ALLOWED.</li>
                <li><span>✓</span> Only paid entries will be considered in the draw.</li>
              </ul>
            </article>

          </div>

          <div class="doubles-rules">
            <div class="doubles-rules-heading">
              <span class="section-kicker">JUNIOR TOURNAMENT</span>
              <h3>DOUBLES <span>AGE RULES</span></h3>
              <p>Players can participate in their respective age group or a younger age group.</p>
            </div>

            <div class="doubles-rule-grid">
              <div class="doubles-rule-card">
                <span class="rule-age">U13</span>
                <div>
                  <b>UNDER 13 DOUBLES</b>
                  <p>Players must be U13 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U15</span>
                <div>
                  <b>UNDER 15 DOUBLES</b>
                  <p>Players must be U15 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U17</span>
                <div>
                  <b>UNDER 17 DOUBLES</b>
                  <p>Players must be U17 or below.</p>
                </div>
              </div>

              <div class="doubles-rule-card">
                <span class="rule-age">U19</span>
                <div>
                  <b>UNDER 19 DOUBLES</b>
                  <p>Players must be U19 or below.</p>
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
            19–20<br />
            <b>DEC 2026</b>
          </div>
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
          </div>

          <!-- LIVE VALIDATION FEEDBACK -->
          <div v-if="form.category" class="fee-validation-panel">
            <p v-if="expectedFormat">
              Selected event requires:
              <strong>{{ expectedFormat }}</strong>
            </p>

            <p v-if="expectedFormat">
              Correct entry fee:
              <strong>₹{{ expectedAmount }}</strong>
            </p>

            <p v-if="formatMismatch" class="validation-error">
              ⚠ This event is a {{ expectedFormat }} event. Please select {{ expectedFormat }} as the playing format.
            </p>

            <p v-else-if="form.format && expectedFormat" class="validation-success">
              ✓ Event and playing format match.
            </p>

            <p v-if="amountMismatch" class="validation-error">
              ⚠ The correct fee for this event is ₹{{ expectedAmount }}. Please enter the exact amount.
            </p>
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
                  <strong>19–20 December 2026</strong>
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
          <strong>19–20 DECEMBER 2026</strong>
        </div>

        <a href="https://wa.me/918208762130" target="_blank" rel="noopener noreferrer" class="footer-contact">
          <span>CONTACT / WHATSAPP</span>
          <strong>+91 82087 62130</strong>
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
          <small>HEER & AYUSHMAN 2026</small>
        </div>

        <button @click="chatOpen = false" aria-label="Close chatbot">×</button>
      </div>

      <div class="chat-messages">
        <div class="bot-message">
          Hi! 👋 Welcome to HEER & AYUSHMAN Badminton Tournament.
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
import { categories, tournamentConfig } from "./config";

export default {
  name: "App",

  data() {
    return {
      categories,
      config: tournamentConfig,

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
    },

    // Calculate the player's age on the first day of the tournament.
    playerAgeOnTournamentDate() {
      if (!this.form.dob) return null;

      const [year, month, day] = this.form.dob.split("-").map(Number);

      if (!year || !month || !day) return null;

      const tournamentDate = new Date(2026, 11, 19);
      let age = tournamentDate.getFullYear() - year;

      const birthdayThisYear = new Date(
        tournamentDate.getFullYear(),
        month - 1,
        day
      );

      if (birthdayThisYear > tournamentDate) {
        age--;
      }

      return age;
    },

    // Determine required format from selected category.
    expectedFormat() {
      return this.getCategoryFormat(this.form.category);
    },

    // Calculate fee from the selected category.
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
        this.form.amount === ""
      ) {
        return false;
      }

      return Number(this.form.amount) !== this.expectedAmount;
    }
  },

  methods: {
    showError(message) {
      this.message = message;
      this.messageType = "error";
    },

    getCategoryFormat(category) {
      const value = String(category || "").toLowerCase();

      if (!value) return "";

      if (
        value.includes("doubles") ||
        value.includes("(men's doubles)") ||
        value.includes("(women's doubles)") ||
        value.includes("(mixed doubles")
      ) {
        return "Doubles";
      }

      if (
        value.includes("singles") ||
        value.includes("(men's singles)") ||
        value.includes("(women's singles)")
      ) {
        return "Singles";
      }

      return "";
    },

    // Validate player's age and gender against the selected event.
    validateAgeEligibility() {
      const category = String(this.form.category || "").toLowerCase();
      const gender = String(this.form.gender || "").toLowerCase().trim();
      const age = this.playerAgeOnTournamentDate;

      if (age === null) {
        this.showError("Please select a valid date of birth.");
        return false;
      }

      // Junior age categories: U9, U11, U13, U15, U17 and U19.
      const juniorMatch = category.match(/\bu(9|11|13|15|17|19)\b/i);

      if (juniorMatch) {
        const maximumAge = Number(juniorMatch[1]);

        // U19 means the player must be younger than 19
        // on 19 December 2026.
        if (age >= maximumAge) {
          this.showError(
            `Age eligibility error! Your age on 19 December 2026 is ${age}. You are not eligible for U${maximumAge}. Please select the correct age category.`
          );
          return false;
        }
      }

      // 30+ category.
      if (category.includes("30+") && age < 30) {
        this.showError(
          `You must be at least 30 years old on 19 December 2026 to participate in the 30+ category. Your age will be ${age}.`
        );
        return false;
      }

      // 40+ category.
      if (category.includes("40+") && age < 40) {
        this.showError(
          `You must be at least 40 years old on 19 December 2026 to participate in the 40+ category. Your age will be ${age}.`
        );
        return false;
      }

      // Boys and men's events require Male.
      const isMaleEvent =
        category.includes("boys singles") ||
        category.includes("men's singles") ||
        category.includes("men's doubles");

      if (isMaleEvent && gender !== "male") {
        this.showError(
          "This event is for male players. Please select the correct gender or category."
        );
        return false;
      }

      // Girls and women's events require Female.
      const isFemaleEvent =
        category.includes("girls singles") ||
        category.includes("women's singles") ||
        category.includes("women's doubles");

      if (isFemaleEvent && gender !== "female") {
        this.showError(
          "This event is for female players. Please select the correct gender or category."
        );
        return false;
      }

      return true;
    },

    validateRegistration() {
      const categoryFormat = this.getCategoryFormat(this.form.category);

      if (!this.form.playerName.trim()) {
        this.showError("Please enter the player's full name.");
        return false;
      }

      if (!/^[6-9][0-9]{9}$/.test(this.form.mobile.trim())) {
        this.showError("Please enter a valid 10-digit Indian mobile number.");
        return false;
      }

      if (!this.form.dob) {
        this.showError("Please select the player's date of birth.");
        return false;
      }

      if (new Date(this.form.dob + "T00:00:00") > new Date()) {
        this.showError("Date of birth cannot be in the future.");
        return false;
      }

      if (!this.form.gender) {
        this.showError("Please select the player's gender.");
        return false;
      }

      if (!this.form.city.trim()) {
        this.showError("Please enter the player's city.");
        return false;
      }

      if (!this.form.category) {
        this.showError("Please select a tournament event.");
        return false;
      }

      if (!categoryFormat) {
        this.showError(
          "Unable to identify the selected event format. Please select a valid category."
        );
        return false;
      }

      // Check age and gender eligibility.
      if (!this.validateAgeEligibility()) {
        return false;
      }

      if (!this.form.format) {
        this.showError("Please select Singles or Doubles playing format.");
        return false;
      }

      // Prevent Singles event + Doubles format, and vice versa.
      if (this.form.format !== categoryFormat) {
        this.showError(
          `Invalid playing format! The selected event is ${categoryFormat}. Please select ${categoryFormat}.`
        );
        return false;
      }

      if (
        this.form.format === "Doubles" &&
        !this.form.partnerName.trim()
      ) {
        this.showError("Please enter your doubles partner's name.");
        return false;
      }

      if (
        this.form.format === "Doubles" &&
        this.form.partnerMobile.trim() &&
        !/^[6-9][0-9]{9}$/.test(this.form.partnerMobile.trim())
      ) {
        this.showError(
          "Please enter a valid 10-digit partner mobile number, or leave it blank."
        );
        return false;
      }

      // Verify exact entry fee.
      const enteredAmount = Number(this.form.amount);

      if (
        !Number.isFinite(enteredAmount) ||
        enteredAmount !== this.expectedAmount
      ) {
        this.showError(
          `Incorrect payment amount! The correct ${categoryFormat} entry fee is ₹${this.expectedAmount}. Please enter the exact amount.`
        );
        return false;
      }

      if (!this.paymentFile) {
        this.showError("Please upload your payment screenshot.");
        return false;
      }

      if (!this.form.consent) {
        this.showError("Please confirm your details before submitting.");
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

      const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/webp",
        "application/pdf"
      ];

      if (!allowedTypes.includes(file.type)) {
        this.showError(
          "Invalid file type. Please upload JPG, PNG, WEBP or PDF."
        );

        this.paymentFile = null;
        this.fileName = "";
        event.target.value = "";
        return;
      }

      if (file.size > 4 * 1024 * 1024) {
        this.showError(
          "Please upload a payment screenshot smaller than 4 MB."
        );

        this.paymentFile = null;
        this.fileName = "";
        event.target.value = "";
        return;
      }

      this.message = "";
      this.messageType = "";
    },

    async submitRegistration() {
      this.message = "";
      this.messageType = "";

      // Validate all fields before submission.
      if (!this.validateRegistration()) {
        return;
      }

      if (!this.config.googleAppsScriptUrl) {
        this.showError(
          "Registration is not connected yet. Please contact the organiser."
        );
        return;
      }

      this.submitting = true;

      try {
        const base64 = await this.fileToBase64(this.paymentFile);

        // Recalculate fee instead of trusting manually entered amount.
        const verifiedAmount = this.expectedAmount;

        const payload = {
          ...this.form,
          amount: verifiedAmount,
          expectedFormat: this.expectedFormat,
          expectedAmount: verifiedAmount,
          playerAgeOnTournamentDate: this.playerAgeOnTournamentDate,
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

        this.showError(
          "We could not prepare your registration. Please try again or contact the organiser on WhatsApp."
        );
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
