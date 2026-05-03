const formData = new FormData();
formData.append("access_key", "af7f78e9-082d-41f4-a654-6b07195cb3d2");
formData.append("name", "Test");
formData.append("email", "test@example.com");
formData.append("message", "Test message");

fetch("https://api.web3forms.com/submit", {
  method: "POST",
  headers: {
      "Accept": "application/json"
  },
  body: formData
}).then(res => {
  console.log("Status:", res.status);
  return res.text();
}).then(console.log).catch(console.error);
