import Popup from "./Popup.js";

export default class PopupWithForm extends Popup {
  constructor(popupSelector, handleFormSubmit, formValidator) {
    super(popupSelector);
    this._handleFormSubmit = handleFormSubmit;
    this._handleFormSubmit = this._handleFormSubmit.bind(this);
    this._formValidator = formValidator;
    const submitForm = this._popup.querySelector(".popup__form");
    submitForm.addEventListener("submit", (evt) => {
      evt.preventDefault();
      this._handleFormSubmit(this._getInputValues());
      this.close();
    });
  }

  setInputValues(data) {
    const inputName = this._popup.querySelector(".popup__input_type_name");
    const inputDescription = this._popup.querySelector(
      ".popup__input_type_description",
    );
    inputName.value = data.name;
    inputDescription.value = data.job;
  }

  setEventListeners() {
    super.setEventListeners();
  }

  close() {
    super.close();
    const formElement = this._popup.querySelector(".popup__form");
    formElement.reset();
    this._formValidator.resetValidation();
  }

  _getInputValues() {
    const inputList = this._popup.querySelectorAll(".popup__input");
    return Array.from(inputList).reduce((acumulador, input) => {
      acumulador[input.name] = input.value;
      return acumulador;
    }, {});
  }
}
