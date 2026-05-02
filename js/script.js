document.addEventListener('DOMContentLoaded', () => {
    const sendLinkBtn = document.getElementById('sendLinkBtn');
    const emailInput = document.getElementById('emailInput');
    const emailError = document.getElementById('emailError');
    const emailSuccess = document.getElementById('emailSuccess');
    const successMsgText = document.getElementById('successMsgText');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');

    if (sendLinkBtn && emailInput) {
        const handleSend = () => {
            let emailAddress = emailInput.value.trim();
            
            // Reset state
            emailError.classList.add('d-none');
            emailSuccess.classList.add('d-none');
            
            if (!emailAddress) {
                emailError.textContent = "Please enter an email address.";
                emailError.classList.remove('d-none');
                return;
            }
            
            // Basic email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailAddress)) {
                emailError.textContent = "Please enter a valid email address.";
                emailError.classList.remove('d-none');
                return;
            }

            // Set loading state
            sendLinkBtn.disabled = true;
            btnText.textContent = "Sending...";
            btnSpinner.classList.remove('d-none');
            
            // EmailJS Integration
            const serviceID = 'service_56kcmyq';
            const templateID = 'template_iwywo32';
            
            // The greeting message
            const ownerName = "Pramit";
            const portfolioLink = "https://my-port-folio-tau-lilac.vercel.app/";
            const emailSubject = "Link to Pramit's Personal Portfolio";
            
            const enhancedMessage = `Hello there! 👋\n\nThank you so much for visiting the Tutorials Freak website!\n\nI'm ${ownerName}, the creator and owner of this platform. As requested, here is the direct link to explore my personal portfolio:\n👉 ${portfolioLink}\n\nFeel free to look around, and don't hesitate to reach out if you have any questions or opportunities!\n\nHappy Learning! 🚀\n- ${ownerName}`;
            
            const templateParams = {
                to_email: emailAddress,
                subject: emailSubject,
                message: enhancedMessage
            };

            // Send via EmailJS API
            emailjs.send(serviceID, templateID, templateParams)
                .then((response) => {
                    sendLinkBtn.disabled = false;
                    btnText.textContent = "Send Link";
                    btnSpinner.classList.add('d-none');
                    
                    successMsgText.textContent = `Success! Email sent to ${emailAddress}`;
                    emailSuccess.classList.remove('d-none');
                    emailInput.value = '';
                })
                .catch((error) => {
                    sendLinkBtn.disabled = false;
                    btnText.textContent = "Send Link";
                    btnSpinner.classList.add('d-none');
                    
                    emailError.textContent = "Failed to send email. Check API configuration.";
                    emailError.classList.remove('d-none');
                    console.error('EmailJS Error:', error);
                });
        };

        sendLinkBtn.addEventListener('click', handleSend);
        
        emailInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSend();
            }
        });
        
        emailInput.addEventListener('input', () => {
            emailError.classList.add('d-none');
            emailSuccess.classList.add('d-none');
        });
    }
});