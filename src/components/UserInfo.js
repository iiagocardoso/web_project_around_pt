export default class UserInfo {
  constructor({ nameSelector, aboutSelector, avatarSelector }) {
    this._userNameSelector = document.querySelector(nameSelector);
    this._userAboutSelector = document.querySelector(aboutSelector);
    this._userAvatarSelector = document.querySelector(avatarSelector);
  }

  getUserInfo() {
    return {
      name: this._userNameSelector.textContent,
      about: this._userAboutSelector.textContent,
      avatar: this._userAvatarSelector.src,
    };
  }

  setUserInfo(data) {
    this._userNameSelector.textContent = data.name;
    this._userAboutSelector.textContent = data.about;
    this._userAvatarSelector.src = data.avatar;
  }
}
