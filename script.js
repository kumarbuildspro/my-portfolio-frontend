document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = e.target[0].value;
    const email = e.target[1].value;
    const message = e.target[2].value;

    try {
        const response = await fetch('https://my-portfolio-backend-czct.onrender.com/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();

        if (data.success) {
            alert('Message Sent Successfully!');
            e.target.reset();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (err) {
        alert('Server Issue, please try again later!');
    }
});
