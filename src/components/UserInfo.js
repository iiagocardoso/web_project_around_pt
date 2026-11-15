export default class UserInfo {
  constructor({ nameSelector, jobSelector }) {
    this._userNameSelector = document.querySelector(nameSelector);
    this._userJobSelector = document.querySelector(jobSelector);
  }

  getUserInfo() {
    return {
      name: this._userNameSelector.textContent,
      job: this._userJobSelector.textContent,
    };
  }

  setUserInfo(data) {
    this._userNameSelector.textContent = data.name;
    this._userJobSelector.textContent = data.job;
  }
}
