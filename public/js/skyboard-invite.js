// Read the invite token from /skyboard/invite/<token> or ?code=. Untrusted input: textContent / encodeURIComponent only.
  const TOKEN_RE = /^[A-Za-z0-9._~-]{1,256}$/;

  function readToken() {
    const segments = window.location.pathname.split("/").filter(Boolean);
    // ["skyboard", "invite", "<token>", ...]
    let candidate = null;
    if (segments[0] === "skyboard" && segments[1] === "invite" && segments.length >= 3) {
      try {
        candidate = decodeURIComponent(segments[2]);
      } catch {
        candidate = null;
      }
    }
    if (!candidate) {
      candidate = new URLSearchParams(window.location.search).get("code");
    }
    candidate = candidate ? candidate.trim() : null;
    return candidate && TOKEN_RE.test(candidate) ? candidate : null;
  }

  const token = readToken();
  const codeBlock = document.getElementById("invite-code-block");
  const codeEl = document.getElementById("invite-code");
  const noCode = document.getElementById("invite-no-code");
  const openLink = document.getElementById("open-skyboard");
  const copyBtn = document.getElementById("copy-invite");
  const copyStatus = document.getElementById("copy-status");

  if (token && codeBlock && codeEl) {
    codeEl.textContent = token;
    codeBlock.hidden = false;
    if (openLink) openLink.href = "skyboard://invite/" + encodeURIComponent(token);
  } else if (noCode) {
    noCode.hidden = false;
  }

  if (copyBtn && token) {
    let resetTimer;
    copyBtn.addEventListener("click", async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(token);
        ok = true;
      } catch {
        ok = false;
      }
      copyBtn.textContent = ok ? "Copied" : "Copy failed";
      if (copyStatus) {
        copyStatus.textContent = ok
          ? "Invite code copied to the clipboard."
          : "Couldn\u2019t copy automatically. Select the code above and copy it manually.";
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copy invite code";
        if (copyStatus) copyStatus.textContent = "";
      }, 2500);
    });
  }
