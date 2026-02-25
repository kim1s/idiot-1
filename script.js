const joinBtn = document.getElementById("joinBtn");

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");

  Object.assign(el.style, {
    position: "fixed",
    left: "50%",
    bottom: "22px",
    transform: "translateX(-50%)",
    background: "rgba(15, 15, 15, 0.92)",
    color: "white",
    padding: "10px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    boxShadow: "0 10px 26px rgba(0, 0, 0, 0.18)",
    maxWidth: "calc(100vw - 24px)",
    textAlign: "center",
    display: "inline-flex",
    alignItems: "center",
    columnGap: "10px",
    zIndex: 9999,
  });

  const textNode = document.createElement("span");
  textNode.textContent = message;
  textNode.style.display = "block";

  const okButton = document.createElement("button");
  okButton.type = "button";
  okButton.textContent = "OK";
  Object.assign(okButton.style, {
    border: "0",
    background: "white",
    color: "#111",
    padding: "4px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  });

  okButton.addEventListener("click", () => {
    el.remove();
  });

  el.appendChild(textNode);
  el.appendChild(okButton);

  document.body.appendChild(el);
}

joinBtn?.addEventListener("click", () => {
  showToast(
    "Haha, this button doesn’t do anything yet. But thank you. You’re a kind person, and that means a lot to me."
  );
});

