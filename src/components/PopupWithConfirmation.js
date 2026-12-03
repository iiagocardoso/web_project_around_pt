import Popup from "./Popup.js";

export default class PopupWithConfirmation extends Popup {
  constructor(popupSelector, handleConfirm) {
    super(popupSelector);
    this.handleConfirm = handleConfirm;
    this._confirmButton = this._popup.querySelector(".popup__button-confirm");
  }

  setEventListeners() {
    super.setEventListeners();
    this._confirmButton.addEventListener("click", this.handleConfirm);
  }
}
