const addBtn = document.getElementById("addBtn");
const notificationList = document.getElementById("notificationList");

let notifications = [
  {
    app: "Discord",
    message: "新しいメッセージがあります",
    unread: true
  },
  {
    app: "Gmail",
    message: "メールを受信しました",
    unread: false
  }
];

function renderNotifications() {
  notificationList.innerHTML = "";

  notifications.forEach((notification) => {
    const div = document.createElement("div");

    div.classList.add("notification");

    if (notification.unread) {
      div.classList.add("unread");
    }

    div.innerHTML = `
      <h3>${notification.app}</h3>
      <p>${notification.message}</p>
    `;

    notificationList.appendChild(div);
  });
}

addBtn.addEventListener("click", () => {
  notifications.push({
    app: "LINE",
    message: "新しい通知です",
    unread: true
  });

  renderNotifications();
});

renderNotifications();