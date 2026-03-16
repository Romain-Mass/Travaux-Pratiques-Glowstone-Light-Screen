const $btnSwitch = document.querySelector("#light");
const $glowstone = document.querySelector("#glowstone");
const $modal = document.querySelector("#menu");
const $body = document.body;
const $btnChange = document.querySelector("#toggleLight");
const $Off = document.querySelector("#menu-code-status");

let isOn = false;

$btnSwitch.addEventListener("click", () => {
	$modal.showModal();
});

$btnChange.addEventListener("click", () => {
	isOn = !isOn;

	if (isOn) {
		$glowstone.src = "assets/glowstone-on.webp";
		$body.style.backgroundColor = "beige";
		$Off.textContent = "Off";
	} else {
		$glowstone.src = "assets/glowstone-off.webp";
		$body.style.backgroundColor = "#22190d";
		$Off.textContent = "On";
	}

	$modal.close();
});
