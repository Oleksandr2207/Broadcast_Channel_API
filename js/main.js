const form = document.querySelector("form");
const showMessage = document.querySelector(".show-message");

// Define channel
const myChannel = "first_channel";
const broadcast = new BroadcastChannel(myChannel);

// Message function
const sendMessage = (message) => {
  broadcast.postMessage(message);
};

let timeOut;

function showMessageFunction(message) {
  showMessage.innerHTML = message.charAt(0).toUpperCase() + message.slice(1);

  if (timeOut) {
    resetTimeOut(timeOut);
  }

  timeOut = setTimeout(() => {
    showMessage.innerHTML = "";
  }, 5000);
}

function resetTimeOut(timeOutId) {
  clearTimeout(timeOutId);
}

form.onsubmit = (e) => {
  e.preventDefault();

  let msg = form.elements.message.value;

  sendMessage(msg);
  showMessageFunction(msg);

  form.reset();
};

broadcast.addEventListener("message", (e) => {
  showMessageFunction(e.data);
});
