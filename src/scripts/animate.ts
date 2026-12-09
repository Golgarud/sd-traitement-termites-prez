// Entrance animations: elements marked data-animate, data-grow (bars) or data-ring (score rings)
// get .is-visible when they scroll into view. The CSS in keirozen.css hides them only while
// <html> has .js-animate, set by Layout.astro, so nothing stays hidden without this script.

const root = document.documentElement;
const targets = document.querySelectorAll<Element>(
	"[data-animate], [data-grow], [data-ring]",
);

if (!("IntersectionObserver" in window)) {
	root.classList.remove("js-animate");
} else {
	// Children of a [data-stagger] group come in one after the other (step in ms, default 90).
	for (const group of document.querySelectorAll<HTMLElement>(
		"[data-stagger]",
	)) {
		const step = Number(group.dataset.stagger) || 90;
		group
			.querySelectorAll<HTMLElement>(":scope > [data-animate]")
			.forEach((el, i) => {
				el.style.setProperty("--delay", `${i * step}ms`);
			});
	}

	// Once shown, an element drops its animation attributes so hover effects (.lift) work normally.
	const settle = (event: Event) => {
		const el = event.currentTarget as HTMLElement;
		// transitionend bubbles: ignore the ones from animated children.
		if (
			event.target !== el ||
			(event as TransitionEvent).propertyName !== "opacity"
		)
			return;
		el.removeAttribute("data-animate");
		el.style.removeProperty("--delay");
		el.removeEventListener("transitionend", settle);
	};

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
	);

	for (const el of targets) {
		if (el.hasAttribute("data-animate"))
			el.addEventListener("transitionend", settle);
		observer.observe(el);
	}
}
