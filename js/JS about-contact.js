// ==========================================================================
// North Peak - About & Contact Page Scripts
// Features:
//   1. Copy-to-clipboard button for the contact email address
//   2. Live character counter for the message textarea
//   3. Client-side validation for all contact form fields
//   4. Safe confirmation summary view after submission
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. Copy Contact Email Button
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailTextEl = document.getElementById("contact-email-text");
  const copyStatusEl = document.getElementById("copy-status");

  if (copyEmailBtn && emailTextEl) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailAddress = emailTextEl.textContent.trim();
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(emailAddress);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        // Fallback for local file:// environments without Clipboard API permission
        const tempInput = document.createElement("input");
        tempInput.value = emailAddress;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copyStatusEl) {
        copyStatusEl.textContent = copied
          ? "Email copied to clipboard."
          : `Email address: ${emailAddress}`;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 2. Contact Form Elements & Live Character Counter
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const topicSelect = document.getElementById("contact-topic");
  const destinationInput = document.getElementById("contact-destination");
  const messageInput = document.getElementById("contact-message");
  const consentCheckbox = document.getElementById("contact-consent");
  const charCountEl = document.getElementById("message-char-count");
  const feedbackEl = document.getElementById("contact-feedback");

  const nameError = document.getElementById("contact-name-error");
  const emailError = document.getElementById("contact-email-error");
  const topicError = document.getElementById("contact-topic-error");
  const messageError = document.getElementById("contact-message-error");
  const consentError = document.getElementById("contact-consent-error");

  const successCard = document.getElementById("contact-success-card");
  const summaryName = document.getElementById("summary-name");
  const summaryEmail = document.getElementById("summary-email");
  const summaryTopic = document.getElementById("summary-topic");
  const summaryDestination = document.getElementById("summary-destination");
  const summaryMessage = document.getElementById("summary-message");
  const sendAnotherBtn = document.getElementById("send-another-btn");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function updateCharCounter() {
    if (!messageInput || !charCountEl) return;
    const maxLen = messageInput.getAttribute("maxlength") || "500";
    charCountEl.textContent = `${messageInput.value.length} / ${maxLen}`;
  }

  if (messageInput) {
    messageInput.addEventListener("input", () => {
      updateCharCounter();
      if (messageError && messageInput.value.trim().length >= 15) {
        messageError.textContent = "";
      }
    });
    updateCharCounter();
  }

  // Clear field errors as the user edits them
  if (nameInput && nameError) {
    nameInput.addEventListener("input", () => {
      if (nameInput.value.trim().length >= 2) nameError.textContent = "";
    });
  }
  if (emailInput && emailError) {
    emailInput.addEventListener("input", () => {
      if (EMAIL_REGEX.test(emailInput.value.trim())) emailError.textContent = "";
    });
  }
  if (topicSelect && topicError) {
    topicSelect.addEventListener("change", () => {
      if (topicSelect.value) topicError.textContent = "";
    });
  }
  if (consentCheckbox && consentError) {
    consentCheckbox.addEventListener("change", () => {
      if (consentCheckbox.checked) consentError.textContent = "";
    });
  }

  function clearAllErrors() {
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (topicError) topicError.textContent = "";
    if (messageError) messageError.textContent = "";
    if (consentError) consentError.textContent = "";
    if (feedbackEl) {
      feedbackEl.className = "form-feedback";
      feedbackEl.textContent = "";
    }
  }

  // ------------------------------------------------------------------------
  // 3. Form Validation & Submission Summary
  // ------------------------------------------------------------------------
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearAllErrors();

      const fullName = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const topic = topicSelect ? topicSelect.value : "";
      const destination = destinationInput ? destinationInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";
      const consented = consentCheckbox ? consentCheckbox.checked : false;

      let isValid = true;

      if (fullName.length < 2) {
        if (nameError) nameError.textContent = "Please enter your full name (at least 2 characters).";
        isValid = false;
      }

      if (!EMAIL_REGEX.test(email)) {
        if (emailError) emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (!topic) {
        if (topicError) topicError.textContent = "Please select an inquiry topic.";
        isValid = false;
      }

      if (message.length < 15) {
        if (messageError) {
          messageError.textContent = "Please write a message of at least 15 characters.";
        }
        isValid = false;
      }

      if (!consented) {
        if (consentError) {
          consentError.textContent = "Please check the box to confirm your inquiry.";
        }
        isValid = false;
      }

      if (!isValid) {
        if (feedbackEl) {
          feedbackEl.className = "form-feedback error";
          feedbackEl.textContent = "Please correct the highlighted fields before sending.";
        }
        return;
      }

      // Populate confirmation summary safely using textContent
      if (summaryName) summaryName.textContent = fullName;
      if (summaryEmail) summaryEmail.textContent = email;
      if (summaryTopic) summaryTopic.textContent = topic;
      if (summaryDestination) {
        summaryDestination.textContent = destination || "Not specified";
      }
      if (summaryMessage) summaryMessage.textContent = message;

      contactForm.hidden = true;
      if (successCard) {
        successCard.hidden = false;
      }
    });
  }

  if (sendAnotherBtn && contactForm && successCard) {
    sendAnotherBtn.addEventListener("click", () => {
      contactForm.reset();
      clearAllErrors();
      updateCharCounter();
      successCard.hidden = true;
      contactForm.hidden = false;
      if (nameInput) {
        nameInput.focus();
      }
    });
  }
});
