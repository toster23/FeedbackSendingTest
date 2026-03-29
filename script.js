const form = document.getElementById("form");
const submitBtn = form.querySelector('button[type="submit"]');

document.getElementById("post").addEventListener("click", async e => {
	e.preventDefault();

	const formData = new FormData(form);
	formData.append("access_key", "7127d952-3095-4449-b6e4-f84002e795e8");

	const originalText = submitBtn.textContent;

	submitBtn.textContent = "Sending...";
	submitBtn.disabled = true;

	try {
		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			body: formData,
		});

		const data = await response.json();

		if (response.ok) {
			alert("Success! Your message has been sent.");
			form.reset();
		} else {
			alert("Error: " + data.message);
		}
	} catch (error) {
		alert("Something went wrong. Please try again.");
	} finally {
		submitBtn.textContent = originalText;
		submitBtn.disabled = false;
	}
});

document.getElementById("tg").addEventListener("click", formSend);

const TOKEN = "8643750031:AAGwmodErNI5C3ljzJzqVaJGrQWu-_1N9Qk";
const CHAT_ID = "5715771047";
const API_URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

async function formSend(event) {
	event.preventDefault();
	let message = `Отзыв от ${this.name.value}\n${this.text.value}`;
	const response = await fetch(API_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			chat_id: CHAT_ID,
			text: message,
		}),
	});
	const result = await response.json();
	if (result.ok) {
		alert("Отправлено");
		form.reset();
	} else alert("Не отправлено");
}
