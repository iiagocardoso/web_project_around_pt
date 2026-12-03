export default class Api {
  constructor(options) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  getUserInfo() {
    return fetch(`${this.baseUrl}/users/me`, {
      method: "GET",
      headers: this.headers,
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  getCards() {
    return fetch(`${this.baseUrl}/cards/`, {
      method: "GET",
      headers: this.headers,
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  editUserInfo(name, about) {
    return fetch(`${this.baseUrl}users/me`, {
      method: "PATCH",
      headers: {
        ...this.headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        about: about,
      }),
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  editAvatar(avatar) {
    return fetch(`${this.baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: {
        ...this.headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        avatar: avatar,
      }),
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  addNewCard(name, link) {
    return fetch(`${this.baseUrl}/cards/`, {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        link: link,
      }),
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  changeLikeCardStatus(cardId, isLiked) {
    return fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "PUT" : "DELETE",
      headers: this.headers,
    }).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Erro: ${res.status}`);
    });
  }

  deleteCard(cardId) {
    return fetch(`${this.baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this.headers,
    }).then((res) => {
      return res.ok ? Promise.resolve() : Promise.reject(`Erro: ${res.status}`);
    });
  }
}
