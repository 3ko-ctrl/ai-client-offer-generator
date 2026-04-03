const form = document.getElementById("offer-form");
const shareButton = document.getElementById("share-state");

const fields = {
  niche: document.getElementById("niche"),
  service: document.getElementById("service"),
  client: document.getElementById("client"),
  price: document.getElementById("price"),
  channel: document.getElementById("channel"),
  differentiator: document.getElementById("differentiator"),
  outcome: document.getElementById("outcome"),
};

const outputs = {
  offer: document.getElementById("offer-statement"),
  pain: document.getElementById("pain-framing"),
  opener: document.getElementById("outreach-opener"),
  cta: document.getElementById("cta-line"),
  followUp: document.getElementById("follow-up"),
  nextMove: document.getElementById("next-move"),
};

function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function channelLabel(channel) {
  const labels = {
    email: "cold email",
    linkedin: "LinkedIn DM",
    instagram: "Instagram DM",
    twitter: "X DM",
    call: "sales call",
  };
  return labels[channel] || channel;
}

function buildOffer(data) {
  const differentiator = data.differentiator
    ? ` by ${data.differentiator}`
    : "";

  return `I help ${data.client} in ${data.niche} use ${data.service}${differentiator} so they can ${data.outcome} without wasting time on scattered outreach or weak offers.`;
}

function buildPain(data) {
  return `${capitalize(data.client)} usually do not have a ${data.service} problem first. They have an offer-clarity problem: the value is hard to explain, the outreach sounds generic, and the next step is not obvious enough to earn a reply.`;
}

function buildOpener(data) {
  const introByChannel = {
    email: `I took a look at how ${data.client} in ${data.niche} usually position ${data.service}, and most of them are leaving money on the table because the offer is too broad.`,
    linkedin: `Quick thought: a lot of ${data.client} in ${data.niche} are probably underusing ${data.service} because the offer is not framed tightly enough.`,
    instagram: `Saw what you're building in ${data.niche}. I had an idea for how ${data.service} could be positioned to help ${data.client} ${data.outcome}.`,
    twitter: `Had a thought after looking at ${data.niche} offers: ${data.client} could make ${data.service} feel much easier to buy if the promise was sharper.`,
    call: `From what I’ve seen, ${data.client} in ${data.niche} don’t usually need more tactics. They need a clearer offer for ${data.service}.`,
  };
  return introByChannel[data.channel] || introByChannel.email;
}

function buildCTA(data) {
  return `If you want, I can map out a tighter ${data.service} offer for ${data.client} around ${data.price} and show you how I’d turn it into a ${channelLabel(data.channel)} sequence.`;
}

function buildFollowUp(data) {
  return `Following up in case this is useful: I sketched a cleaner offer angle for ${data.service} that could help ${data.client} ${data.outcome}. Happy to send the short version if you want to compare it with what you’re using now.`;
}

function buildNextMove(data) {
  return `Use the offer statement on your landing page or profile, send the opener through ${channelLabel(data.channel)}, then package the deeper workflow inside your full AI Client Acquisition OS.`;
}

function getFormData() {
  return {
    niche: fields.niche.value.trim(),
    service: fields.service.value.trim(),
    client: fields.client.value.trim(),
    price: fields.price.value.trim(),
    channel: fields.channel.value,
    differentiator: fields.differentiator.value.trim(),
    outcome: fields.outcome.value.trim(),
  };
}

function setOutputText(data) {
  outputs.offer.textContent = buildOffer(data);
  outputs.offer.classList.remove("muted");
  outputs.pain.textContent = buildPain(data);
  outputs.pain.classList.remove("muted");
  outputs.opener.textContent = buildOpener(data);
  outputs.opener.classList.remove("muted");
  outputs.cta.textContent = buildCTA(data);
  outputs.cta.classList.remove("muted");
  outputs.followUp.textContent = buildFollowUp(data);
  outputs.followUp.classList.remove("muted");
  outputs.nextMove.textContent = buildNextMove(data);
  outputs.nextMove.classList.remove("muted");
}

function writeQueryState(data) {
  const params = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const next = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, "", next);
}

function hydrateFromQuery() {
  const params = new URLSearchParams(window.location.search);
  let found = false;
  Object.entries(fields).forEach(([key, field]) => {
    const value = params.get(key);
    if (value !== null) {
      field.value = value;
      found = true;
    }
  });
  if (found) {
    setOutputText(getFormData());
  }
}

async function copyText(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    const original = button.textContent;
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = original;
    }, 1400);
  } catch {
    alert("Copy failed. Try manually selecting the text.");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = getFormData();
  if (!data.niche || !data.service || !data.client || !data.price || !data.outcome) {
    return;
  }
  setOutputText(data);
  writeQueryState(data);
});

shareButton.addEventListener("click", () => {
  const data = getFormData();
  writeQueryState(data);
  copyText(window.location.href, shareButton);
});

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.copy);
    copyText(target.textContent, button);
  });
});

hydrateFromQuery();
