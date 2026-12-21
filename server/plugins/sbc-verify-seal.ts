// Saudi Business Center (المركز السعودي للأعمال) e-authentication seal.
// Injected straight into the server-rendered <body>, outside the Vue app root,
// so it is present in the raw HTML on every page and hydration never touches it.
const SBC_SEAL = [
  '<div class="sbc-verify-seal" data-token="K29zL050ZDFDUXcza0FJb2djbjdCUT09" data-position="bottom-left"></div>',
  '<script src="https://eauthenticate.saudibusiness.gov.sa/EAuthSealApi/seal.js" async></script>',
].join("\n");

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("render:html", (html) => {
    html.bodyAppend.push(SBC_SEAL);
  });
});
