import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForms.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const profileEdit = document.querySelector(".profile__edit-button");
const popupEdit = document.querySelector("#edit-popup");
const newCardPopup = document.querySelector("#new-card-popup");
const profileForm = popupEdit.querySelector("#edit-profile-form");
const newCardForm = newCardPopup.querySelector("#new-card-form");

const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const handleProfileFormSubmit = function (data) {
  userInfo.setUserInfo({
    name: data.name,
    job: data.description,
  });
};

const handleCardImageClick = function (evt) {
  const link = evt.target.src;
  const name =
    evt.target.parentElement.querySelector(".card__title").textContent;
  imagePopup.open({ name, link });
};

const renderCard = function (item) {
  const newCard = new Card(
    item.name,
    item.link,
    "#card-template",
    handleCardImageClick,
  );
  cardListSection.addItem(newCard.getCardElement());
};

const handleCardFormSubmit = function (data) {
  renderCard({ name: data["place-name"], link: data["link"] });
};

const profileFormValidator = new FormValidator(validationConfig, profileForm);
const cardFormValidator = new FormValidator(validationConfig, newCardForm);
const imagePopup = new PopupWithImage("#image-popup");
const editPopup = new PopupWithForm(
  "#edit-popup",
  handleProfileFormSubmit,
  profileFormValidator,
);
const addCardPopup = new PopupWithForm(
  "#new-card-popup",
  handleCardFormSubmit,
  cardFormValidator,
);
const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

let cardListSection;
cardListSection = new Section(
  {
    items: initialCards,
    renderer: renderCard,
  },
  ".cards__list",
);

cardListSection.renderItems();
profileFormValidator.setEventListeners();
cardFormValidator.setEventListeners();

profileEdit.addEventListener("click", function () {
  handleOpenEditModal();
});

const handleOpenEditModal = function () {
  editPopup.setInputValues(userInfo.getUserInfo());
  editPopup.open();
  profileFormValidator.resetValidation();
};

const newCardBtn = document.querySelector(".profile__add-button");

newCardBtn.addEventListener("click", function () {
  addCardPopup.open();
});
