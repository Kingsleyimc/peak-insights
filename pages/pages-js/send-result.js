function validateEmail() {
  const sendBtn = document.querySelector('.send-results-btn');
  const emailContainer = document.getElementById('email-container');
  const resultSentContainer = document.getElementById('result-sent-container');
  const emailInput = document.getElementById('emailInput');
  const errorMsg = document.querySelector('.error-pop-up');
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Reset UI state
  errorMsg.style.display = 'none';
  errorMsg.textContent = '';

  // Basic email validation
  if (emailValue === '') {
    errorMsg.textContent = 'Please enter your email.';
    errorMsg.style.display = 'block';
    return;
  } else if (!emailPattern.test(emailValue)) {
    errorMsg.textContent = 'Please enter a valid email address.';
    errorMsg.style.display = 'block';
    return;
  }

  // Disable button while sending
  sendBtn.textContent = 'Sending...';
  sendBtn.disabled = true;

  // ✅ Actually send the email (wait for the result)
  emailjs
    .send("service_f7ua8j6", "template_si40m2g", {
      email: emailValue,
      score: averageScore + "%",
      ...getScoreMessage(averageScore),
      message: `
        <p>Hello,</p>
        <p>Here are your <strong>Business Health Diagnostic</strong> results:</p>
        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
          <tr><td><strong>Score</strong></td><td>${averageScore}%</td></tr>
          <tr><td><strong>Category</strong></td><td>${getScoreMessage(averageScore).category}</td></tr>
          <tr><td><strong>Message</strong></td><td>${getScoreMessage(averageScore).message}</td></tr>
        </table>
        <p>Thank you for using our tool!</p>
        <p>Best regards,<br>Your Business Team</p>
      `
    })
    .then(() => {
      // ✅ Show result page and alert only when email is actually sent
      emailContainer.style.display = 'none';
      resultSentContainer.style.display = 'block';
      alert("✅ Email sent successfully!");
    })
    .catch(() => {
      // ❌ Only show error if sending fails
      errorMsg.textContent = 'Failed to send email. Please try again.';
      errorMsg.style.display = 'block';
      alert("⚠️ Email could not be sent. Please try again.");
    })
    .finally(() => {
      // Re-enable the button
      sendBtn.textContent = 'Send Results';
      sendBtn.disabled = false;
    });
}
